// Node modules
import React, { Component } from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";

// Components
import Navbar from "./Navbar/Navigation";
import NavbarAdmin from "./Navbar/NavigationAdmin";
import UserHome from "./UserHome";
import StartEnd from "./StartEnd";
import ElectionStatus from "./ElectionStatus";

// Contract
import getWeb3 from "../getWeb3";
import Election from "../contracts/Election.json";

// CSS
import "./Home.css";

// const buttonRef = React.createRef();
export default class Home extends Component {
  constructor(props) {
    super(props);
    this.state = {
      ElectionInstance: undefined,
      account: null,
      web3: null,
      isAdmin: false,
      elStarted: false,
      elEnded: false,
      elDetails: {},
    };
  }

  // refreshing once
  componentDidMount = async () => {
    if (!window.location.hash) {
      window.location = window.location + "#loaded";
      window.location.reload();
    }
    try {
      // Get network provider and web3 instance.
      const web3 = await getWeb3();

      // Use web3 to get the user's accounts.
      const accounts = await web3.eth.getAccounts();

      // Get the contract instance.
      const networkId = await web3.eth.net.getId();
      const deployedNetwork = Election.networks[networkId];
      const instance = new web3.eth.Contract(
        Election.abi,
        deployedNetwork && deployedNetwork.address
      );

      // Set web3, accounts, and contract to the state, and then proceed with an
      // example of interacting with the contract's methods.
      this.setState({
        web3: web3,
        ElectionInstance: instance,
        account: accounts[0],
      });

      const admin = await this.state.ElectionInstance.methods.getAdmin().call();
      if (this.state.account === admin) {
        this.setState({ isAdmin: true });
      }

      // Get election start and end values
      const start = await this.state.ElectionInstance.methods.getStart().call();
      this.setState({ elStarted: start });
      const end = await this.state.ElectionInstance.methods.getEnd().call();
      this.setState({ elEnded: end });

      // Getting election details from the contract
      const electionDetails = await this.state.ElectionInstance.methods
      .getElectionDetails()
      .call();
      
      this.setState({
        elDetails: {
          adminName: electionDetails.adminName,
          adminEmail: electionDetails.adminEmail,
          adminTitle: electionDetails.adminTitle,
          electionTitle: electionDetails.electionTitle,
          organizationTitle: electionDetails.organizationTitle,
        },
      });
    } catch (error) {
      // Catch any errors for any of the above operations.
      alert(
        `Failed to load web3, accounts, or contract. Check console for details.`
      );
      console.error(error);
    }
  };
  // end election
  endElection = async () => {
    await this.state.ElectionInstance.methods
      .endElection()
      .send({ from: this.state.account, gas: 1000000 });
    window.location.reload();
  };
  // register and start election
  registerElection = async (data) => {
    await this.state.ElectionInstance.methods
      .setElectionDetails(
        data.adminFName.toLowerCase() + " " + data.adminLName.toLowerCase(),
        data.adminEmail.toLowerCase(),
        data.adminTitle.toLowerCase(),
        data.electionTitle.toLowerCase(),
        data.organizationTitle.toLowerCase()
      )
      .send({ from: this.state.account, gas: 1000000 });
    window.location.reload();
  };

  render() {
    if (!this.state.web3) {
      return (
        <>
          <Navbar />
          <div className="container-main">
            <div className="container-item center-items" style={{textAlign: 'center', padding: '4rem 2rem'}}>
              <div className="loading" style={{width: '3rem', height: '3rem', marginBottom: '2rem'}}></div>
              <h2 style={{marginBottom: '1rem'}}>Connecting to Blockchain</h2>
              <p style={{color: 'var(--text-secondary)'}}>
                Loading Web3, accounts, and smart contracts...
              </p>
            </div>
          </div>
        </>
      );
    }
    return (
      <>
        {this.state.isAdmin ? <NavbarAdmin /> : <Navbar />}
        <div className="container-main">
          {/* Election Rules Section */}
          <div className="container-item info">
            <h3 style={{color: 'var(--info-text)', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
              <i className="fas fa-gavel"></i>
              Election Rules & Guidelines
            </h3>
            <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem'}}>
              <div>
                <h4 style={{color: 'var(--info-text)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
                  <i className="fas fa-user-check"></i>
                  Voter Registration
                </h4>
                <ul style={{color: 'var(--info-text)', paddingLeft: '1.5rem', lineHeight: '1.6'}}>
                  <li>Each voter must register with valid name and phone number</li>
                  <li>Only one registration per blockchain address</li>
                  <li>Admin must verify each registration before voting</li>
                  <li>Registration is required before the election starts</li>
                </ul>
              </div>
              <div>
                <h4 style={{color: 'var(--info-text)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
                  <i className="fas fa-vote-yea"></i>
                  Voting Process
                </h4>
                <ul style={{color: 'var(--info-text)', paddingLeft: '1.5rem', lineHeight: '1.6'}}>
                  <li>One vote per verified voter</li>
                  <li>Votes are recorded on the blockchain</li>
                  <li>Voting is anonymous and secure</li>
                  <li>Cannot change vote once submitted</li>
                </ul>
              </div>
              <div>
                <h4 style={{color: 'var(--info-text)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
                  <i className="fas fa-shield-alt"></i>
                  Security & Transparency
                </h4>
                <ul style={{color: 'var(--info-text)', paddingLeft: '1.5rem', lineHeight: '1.6'}}>
                  <li>All transactions are recorded on blockchain</li>
                  <li>Results are tamper-proof and verifiable</li>
                  <li>Admin cannot manipulate votes</li>
                  <li>Full transparency in the voting process</li>
                </ul>
              </div>
              <div>
                <h4 style={{color: 'var(--info-text)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
                  <i className="fas fa-clock"></i>
                  Election Timeline
                </h4>
                <ul style={{color: 'var(--info-text)', paddingLeft: '1.5rem', lineHeight: '1.6'}}>
                  <li>Registration period: Before election starts</li>
                  <li>Voting period: After admin starts election</li>
                  <li>Results: Available after election ends</li>
                  <li>No voting after election is closed</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="container-item center-items info">
            <div style={{display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap'}}>
              <i className="fas fa-wallet" style={{color: 'var(--primary)', fontSize: '1.5rem'}}></i>
              <div>
                <h4 style={{margin: '0 0 0.5rem 0', color: 'var(--info-text)'}}>Connected Account</h4>
                <code style={{fontSize: '0.875rem', wordBreak: 'break-all'}}>{this.state.account}</code>
              </div>
            </div>
          </div>
          {!this.state.elStarted & !this.state.elEnded ? (
            <div className="container-item attention">
              <div style={{textAlign: 'center'}}>
                <i className="fas fa-clock" style={{fontSize: '2rem', color: 'var(--attention-text)', marginBottom: '1rem'}}></i>
                <h3 style={{color: 'var(--attention-text)', marginBottom: '1rem'}}>Election Not Initialized</h3>
                {this.state.isAdmin ? (
                  <p style={{color: 'var(--attention-text)'}}>Please set up the election details below to begin.</p>
                ) : (
                  <p style={{color: 'var(--attention-text)'}}>Please wait for the admin to initialize the election.</p>
                )}
              </div>
            </div>
          ) : null}
        </div>
        {this.state.isAdmin ? (
          <>
            <this.renderAdminHome />
          </>
        ) : this.state.elStarted ? (
          <>
            <UserHome el={this.state.elDetails} />
          </>
        ) : !this.state.elStarted && this.state.elEnded ? (
          <>
            <div className="container-item success">
              <div style={{textAlign: 'center'}}>
                <i className="fas fa-check-circle" style={{fontSize: '2rem', color: 'var(--success-text)', marginBottom: '1rem'}}></i>
                <h3 style={{color: 'var(--success-text)', marginBottom: '1rem'}}>Election Completed</h3>
                <p style={{color: 'var(--success-text)', marginBottom: '1.5rem'}}>The voting period has ended. View the final results below.</p>
                <Link
                  to="/Results"
                  className="btn btn-success"
                  style={{textDecoration: 'none'}}
                >
                  <i className="fas fa-chart-bar"></i>
                  View Results
                </Link>
              </div>
            </div>
          </>
        ) : null}
      </>
    );
  }

  renderAdminHome = () => {
    const EMsg = (props) => {
      return <span style={{ color: "tomato" }}>{props.msg}</span>;
    };

    const AdminHome = () => {
      // Contains of Home page for the Admin
      const {
        handleSubmit,
        register,
        formState: { errors },
      } = useForm();

      const onSubmit = (data) => {
        this.registerElection(data);
      };

      return (
        <div>
          <form onSubmit={handleSubmit(onSubmit)}>
            {!this.state.elStarted & !this.state.elEnded ? (
              <div className="container-main">
                {/* about-admin */}
                <div className="about-admin">
                  <h3><i className="fas fa-user-shield"></i> About Admin</h3>
                  <div className="form-grid">
                    <div className="form-group">
                      <label className="label-home">
                        Full Name{" "}
                        {errors.adminFName && <span className="error-message">*required</span>}
                      </label>
                      <div className="form-row">
                        <input
                          className="input-home"
                          type="text"
                          placeholder="First Name"
                          {...register("adminFName", {
                            required: true,
                          })}
                        />
                        <input
                          className="input-home"
                          type="text"
                          placeholder="Last Name"
                          {...register("adminLName")}
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label className="label-home">
                        Email Address{" "}
                        {errors.adminEmail && (
                          <span className="error-message">{errors.adminEmail.message}</span>
                        )}
                      </label>
                      <input
                        className="input-home"
                        placeholder="eg. you@example.com"
                        name="adminEmail"
                        {...register("adminEmail", {
                          required: "*Required",
                          pattern: {
                            value: /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$/, // email validation using RegExp
                            message: "*Invalid",
                          },
                        })}
                      />
                    </div>

                    <div className="form-group">
                      <label className="label-home">
                        Job Title or Position{" "}
                        {errors.adminTitle && <span className="error-message">*required</span>}
                      </label>
                      <input
                        className="input-home"
                        type="text"
                        placeholder="eg. HR Head, Election Commissioner"
                        {...register("adminTitle", {
                          required: true,
                        })}
                      />
                    </div>
                  </div>
                </div>
                {/* about-election */}
                <div className="about-election">
                  <h3><i className="fas fa-vote-yea"></i> About Election</h3>
                  <div className="form-grid">
                    <div className="form-group">
                      <label className="label-home">
                        Election Title{" "}
                        {errors.electionTitle && <span className="error-message">*required</span>}
                      </label>
                      <input
                        className="input-home"
                        type="text"
                        placeholder="eg. Student Council Election, Board Election"
                        {...register("electionTitle", {
                          required: true,
                        })}
                      />
                    </div>
                    <div className="form-group">
                      <label className="label-home">
                        Organization Name{" "}
                        {errors.organizationTitle && <span className="error-message">*required</span>}
                      </label>
                      <input
                        className="input-home"
                        type="text"
                        placeholder="eg. Lifeline Academy, Tech University"
                        {...register("organizationTitle", {
                          required: true,
                        })}
                      />
                    </div>
                  </div>
                </div>
                
                {/* Submit Button */}
                <div className="container-item center-items">
                  <button type="submit" className="btn btn-primary" style={{padding: '1rem 2rem', fontSize: '1rem'}}>
                    <i className="fas fa-rocket"></i>
                    Initialize Election
                  </button>
                </div>
              </div>
            ) : this.state.elStarted ? (
              <UserHome el={this.state.elDetails} />
            ) : null}
            <StartEnd
              elStarted={this.state.elStarted}
              elEnded={this.state.elEnded}
              endElFn={this.endElection}
            />
            <ElectionStatus
              elStarted={this.state.elStarted}
              elEnded={this.state.elEnded}
            />
          </form>
        </div>
      );
    };
    return <AdminHome />;
  };
}
