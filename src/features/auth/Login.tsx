import { ArrowLeft, ArrowRight, Check, Eye, EyeOff, LockKeyhole, Mail, Users } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";

export default function Login() {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [message, setMessage] = useState("");
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage("Sign-in is not connected yet. Please check back soon.");
  };

  return <main className="auth-page">
    <section className="auth-story">
      <Link className="auth-back" to="/"><ArrowLeft size={15} /> Back to home</Link>
      <Link className="landing-brand auth-brand" to="/" aria-label="PlanBuddy home"><span className="brand-mark">P<span>B</span></span><span>PLAN BUDDY<small>MAKE PLANS TOGETHER</small></span></Link>
      <div className="auth-story-copy"><span className="auth-eyebrow">GOOD PLANS START HERE</span><h1>Your people.<br />Your plans.<br /><em>All together.</em></h1><p>Bring the group chat to life. Make a plan, share the details, and look forward to what’s next.</p></div>
      <div className="auth-story-bottom"><div className="auth-avatars"><span>A</span><span>M</span><span>R</span><span>+</span></div><div><b>Better when we're together</b><small>Make room for more good times.</small></div></div>
      <div className="auth-photo" aria-hidden="true" />
    </section>
    <section className="auth-panel">
      <div className="auth-mobile-brand"><Link className="landing-brand" to="/"><span className="brand-mark">P<span>B</span></span><span>PLAN BUDDY<small>MAKE PLANS TOGETHER</small></span></Link><Link to="/" className="auth-home-link">Home</Link></div>
      <div className="auth-form-wrap">
        <div className="auth-welcome"><span className="auth-eyebrow">YOUR NEXT GREAT PLAN</span><h2>{mode === "login" ? "Welcome back." : "Let’s get together."}</h2><p>{mode === "login" ? "Sign in to pick up where your crew left off." : "Create an account and bring your crew along."}</p></div>
        <div className="auth-tabs" role="tablist" aria-label="Account access"><button role="tab" aria-selected={mode === "login"} className={mode === "login" ? "selected" : ""} onClick={() => { setMode("login"); setMessage(""); }}>Sign in</button><button role="tab" aria-selected={mode === "signup"} className={mode === "signup" ? "selected" : ""} onClick={() => { setMode("signup"); setMessage(""); }}>Create account</button></div>
        <form className="auth-form" onSubmit={submit}>
          {mode === "signup" && <label>Your name<input name="name" autoComplete="name" placeholder="How should we call you?" required /></label>}
          <label>Email address<span className="auth-input"><Mail size={17} /><input type="email" name="email" autoComplete="email" placeholder="you@example.com" required /></span></label>
          <label>Password<span className="auth-input"><LockKeyhole size={17} /><input type={showPassword ? "text" : "password"} name="password" autoComplete={mode === "login" ? "current-password" : "new-password"} placeholder="At least 8 characters" minLength={8} required /><button className="auth-password-toggle" type="button" aria-label={showPassword ? "Hide password" : "Show password"} onClick={() => setShowPassword(!showPassword)}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></span></label>
          {mode === "login" && <div className="auth-options"><label className="auth-check"><input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)} /><span><Check size={12} /></span>Remember me</label><button type="button" className="auth-text-button" onClick={() => setMessage("Password reset is not connected yet.")}>Forgot password?</button></div>}
          <button className="auth-submit" type="submit">{mode === "login" ? "Sign in to PlanBuddy" : "Create your account"}<ArrowRight size={17} /></button>
          {message && <p className="auth-message" role="status">{message}</p>}
        </form>
        <div className="auth-divider"><span>OR CONTINUE WITH</span></div>
        <button className="auth-google" type="button" onClick={() => setMessage("Google sign-in is not connected yet.")}><b className="google-g">G</b>Continue with Google</button>
        <p className="auth-legal">By continuing, you agree to our <Link to="/terms">Terms</Link> and <Link to="/privacy">Privacy Policy</Link>.</p>
        <div className="auth-footnote"><Users size={15} /> One place for all your people and plans</div>
      </div>
    </section>
  </main>;
}
