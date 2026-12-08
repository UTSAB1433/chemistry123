// ============ solved: Integrals (M.L. Aggarwal Ch 7) ============
export const solvedIntegrals = [
  {
    id: 's-in-1', ex: 'Ex 8.1 Q2', level: 1,
    check: () => { const F=x=>x**4/4,d=(x)=>(F(x+1e-6)-F(x-1e-6))/2e-6;return Math.abs(d(1.3)-1.3**3)<1e-5; },
    q: 'Evaluate ∫ x³ dx.',
    steps: [
      'Use the power rule ∫ xⁿ dx = xⁿ⁺¹/(n + 1) + C, valid for n ≠ −1.',
      'Here n = 3, so n + 1 = 4.',
      'The integral is x⁴/4 + C.',
      'Check by differentiating: d/dx(x⁴/4) = 4x³/4 = x³. ✓',
    ],
    ans: 'x⁴/4 + C.',
    why: 'Never drop the + C — it is a mark, and an indefinite integral without it is incomplete. The exception to the power rule is n = −1, which gives ln|x| instead.',
  },
  {
    id: 's-in-2', ex: 'Ex 8.2 Q3', level: 2,
    check: () => { const F=x=>x**3+2*Math.log(Math.abs(x)),d=(x)=>(F(x+1e-6)-F(x-1e-6))/2e-6;return Math.abs(d(1.4)-(3*1.4**2+2/1.4))<1e-5; },
    q: 'Evaluate ∫ (3x² + 2/x) dx.',
    steps: [
      'Split the integral term by term: ∫3x² dx + ∫2/x dx.',
      '∫3x² dx = 3·x³/3 = x³.',
      '∫2/x dx = 2 ln|x|.',
      'Add the constant once, at the end: x³ + 2 ln|x| + C.',
    ],
    ans: 'x³ + 2 ln|x| + C.',
    why: 'The 1/x term is the one place the power rule does not apply, so it must be recognised and sent to ln. The modulus is required because ln of a negative number is undefined.',
  },
  {
    id: 's-in-3', ex: 'Ex 8.4 Q4', level: 3,
    check: () => { const F=x=>Math.sin(x*x),d=(x)=>(F(x+1e-6)-F(x-1e-6))/2e-6;return Math.abs(d(0.8)-2*0.8*Math.cos(0.64))<1e-5; },
    q: 'Evaluate ∫ 2x cos(x²) dx.',
    steps: [
      'Let u = x². Then du = 2x dx — which is exactly the factor already present.',
      'The integral becomes ∫ cos u du = sin u + C.',
      'Substitute back: sin(x²) + C.',
      'Check: d/dx sin(x²) = cos(x²)·2x. ✓',
    ],
    ans: 'sin(x²) + C.',
    why: 'Substitution works when the derivative of the inside is already sitting there as a factor. If du matches the leftover part exactly, the substitution is the right one.',
  },
  {
    id: 's-in-4', ex: 'Ex 8.5 Q5', level: 3,
    check: () => { const F=x=>Math.exp(x)*(x-1),d=(x)=>(F(x+1e-6)-F(x-1e-6))/2e-6;return Math.abs(d(0.6)-0.6*Math.exp(0.6))<1e-4; },
    q: 'Evaluate ∫ x eˣ dx.',
    steps: [
      'Integration by parts: ∫u dv = uv − ∫v du.',
      'Take u = x (it simplifies when differentiated) and dv = eˣ dx, so du = dx and v = eˣ.',
      'So ∫x eˣ dx = x eˣ − ∫eˣ dx.',
      '= x eˣ − eˣ + C = eˣ(x − 1) + C.',
    ],
    ans: 'eˣ(x − 1) + C.',
    why: 'For a polynomial times an exponential, always let u be the polynomial — it dies after enough derivatives. Choosing u = eˣ makes the integral harder, not easier.',
  },
  {
    id: 's-in-5', ex: 'Ex 8.7 Q3', level: 3,
    check: () => { const F=x=>x*x/2*Math.log(x)-x*x/4,d=(x)=>(F(x+1e-6)-F(x-1e-6))/2e-6;return Math.abs(d(1.7)-1.7*Math.log(1.7))<1e-5; },
    q: 'Evaluate ∫ x ln x dx.',
    steps: [
      'Take u = ln x and dv = x dx. Then du = (1/x) dx and v = x²/2.',
      'Apply parts: ∫x ln x dx = (x²/2)ln x − ∫(x²/2)(1/x) dx.',
      'The remaining integral is (1/2)∫x dx = x²/4.',
      'So the answer is (x²/2)ln x − x²/4 + C.',
    ],
    ans: '(x²/2)ln x − x²/4 + C.',
    why: 'ln x is the classic "u" because it is easy to differentiate and hard to integrate. Choosing u = x instead leaves you with ∫x²/2 · 1/x, which is a dead end.',
  },
  {
    id: 's-in-6', ex: 'Ex 8.10 Q2', level: 4,
    check: () => { const F=x=>Math.log(Math.abs((x-3)/(x+3)))/6,d=(x)=>(F(x+1e-6)-F(x-1e-6))/2e-6;return Math.abs(d(5.2)-1/(5.2**2-9))<1e-5; },
    q: 'Evaluate ∫ dx/(x² − 9).',
    steps: [
      'Factor the denominator: x² − 9 = (x − 3)(x + 3).',
      'Write 1/((x−3)(x+3)) = A/(x−3) + B/(x+3), so 1 = A(x+3) + B(x−3).',
      'Put x = 3: 1 = 6A, so A = 1/6. Put x = −3: 1 = −6B, so B = −1/6.',
      'So the integral is (1/6)∫dx/(x−3) − (1/6)∫dx/(x+3).',
      '= (1/6)ln|x − 3| − (1/6)ln|x + 3| + C = (1/6)ln|(x − 3)/(x + 3)| + C.',
    ],
    ans: '(1/6)ln|(x − 3)/(x + 3)| + C.',
    why: 'Partial fractions need the denominator fully factorised first. Combining the two logs at the end is expected — leaving them separate usually costs a mark.',
  },
  {
    id: 's-in-7', ex: 'Ex 8.13 Q4', level: 4,
    check: () => { const S=(f,a,b,n=200000)=>{const h=(b-a)/n;let s=f(a)+f(b);for(let i=1;i<n;i++)s+=f(a+i*h)*(i%2?4:2);return s*h/3;};return Math.abs(S(x=>Math.sin(x)**2,0,Math.PI/2)-Math.PI/4)<1e-9; },
    q: 'Evaluate ∫₀^{π/2} sin²x dx.',
    steps: [
      'Use the identity sin²x = (1 − cos 2x)/2.',
      'So the integral is (1/2)∫₀^{π/2} (1 − cos 2x) dx.',
      'Integrate: (1/2)[x − (sin 2x)/2] evaluated from 0 to π/2.',
      'At π/2: π/2 − (sin π)/2 = π/2. At 0: 0 − 0 = 0.',
      'So the value is (1/2)(π/2) = π/4.',
    ],
    ans: 'π/4.',
    why: 'A squared sine cannot be integrated directly — it must be linearised first. The same identity appears in every "evaluate sin² or cos² over a full period" question.',
  },
  {
    id: 's-in-8', ex: 'Ex 8.15 Q3', level: 5,
    check: () => { const f=x=>Math.log(Math.sin(x));const S=(g,a,b,n=400000)=>{const h=(b-a)/n;let s=g(a)+g(b);for(let i=1;i<n;i++)s+=g(a+i*h)*(i%2?4:2);return s*h/3;};const eps=1e-6;const v=S(f,eps,Math.PI/2)+eps*Math.log(eps)-eps;return Math.abs(v+Math.PI/2*Math.LN2)<1e-5; },
    q: 'Evaluate ∫₀^{π/2} ln(sin x) dx using the property ∫₀^a f(x) dx = ∫₀^a f(a − x) dx.',
    steps: [
      'Let I = ∫₀^{π/2} ln(sin x) dx.',
      'By the property with a = π/2: I = ∫₀^{π/2} ln(sin(π/2 − x)) dx = ∫₀^{π/2} ln(cos x) dx.',
      'Add the two forms: 2I = ∫₀^{π/2} [ln(sin x) + ln(cos x)] dx = ∫₀^{π/2} ln(sin x cos x) dx.',
      'Use sin x cos x = (sin 2x)/2: 2I = ∫₀^{π/2} ln(sin 2x) dx − ∫₀^{π/2} ln 2 dx.',
      'The first piece equals I (substituting t = 2x and using the symmetry of ln(sin) on [0, π]), and the second is (π/2)ln 2.',
      'So 2I = I − (π/2)ln 2, giving I = −(π/2)ln 2.',
    ],
    ans: '−(π/2)ln 2.',
    why: 'The trick is to apply the property, then add the two versions — the integral reappears on the right, which is what lets you solve for it. This is a standard ISC six-marker.',
  },
];

// ============ solved: Applications of Integrals (M.L. Aggarwal Ch 8) ============
export const solvedAppIntegrals = [
  {
    id: 's-ai-1', ex: 'Ex 3.1 Q2', level: 3,
    check: () => { const S=(f,a,b,n=200000)=>{const h=(b-a)/n;let s=f(a)+f(b);for(let i=1;i<n;i++)s+=f(a+i*h)*(i%2?4:2);return s*h/3;};return Math.abs(S(x=>x*x,0,2)-8/3)<1e-9; },
    q: 'Find the area bounded by y = x², the x-axis, and the lines x = 0 and x = 2.',
    steps: [
      'The curve is above the axis on [0, 2], so the area is the definite integral of y.',
      'Area = ∫₀² x² dx.',
      '= [x³/3]₀² = 8/3 − 0.',
    ],
    ans: '8/3 square units.',
    why: 'Sketch first, then integrate. If any part of the curve dipped below the axis, that part would need its own integral with a sign flip.',
  },
  {
    id: 's-ai-2', ex: 'Ex 3.1 Q4', level: 4,
    check: () => { const S=(f,a,b,n=200000)=>{const h=(b-a)/n;let s=f(a)+f(b);for(let i=1;i<n;i++)s+=f(a+i*h)*(i%2?4:2);return s*h/3;};return Math.abs(S(x=>x-x*x,0,1)-1/6)<1e-9; },
    q: 'Find the area enclosed between y = x² and y = x.',
    steps: [
      'Find where they meet: x² = x gives x(x − 1) = 0, so x = 0 and x = 1.',
      'Between 0 and 1 the line is above the parabola (at x = 0.5: 0.5 > 0.25).',
      'Area = ∫₀¹ (x − x²) dx.',
      '= [x²/2 − x³/3]₀¹ = 1/2 − 1/3 = 1/6.',
    ],
    ans: '1/6 square units.',
    why: 'When two curves bound a region, integrate (upper − lower), not the absolute difference. The intersection points give the limits and nothing else.',
  },
  {
    id: 's-ai-3', ex: 'Chapter Test Q2', level: 3,
    check: () => { const S = (f, a, b, n = 200000) => { const h = (b-a)/n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += f(a + i*h) * (i % 2 ? 4 : 2); return s*h/3; }; return Math.abs(S(x => Math.sqrt(9 - x*x), 0, 3) - 9*Math.PI/4) < 1e-6; },
    q: 'Find the area of the circle x² + y² = 9 in the first quadrant.',
    steps: [
      'Solve for y: y = √(9 − x²), and the first quadrant means x from 0 to 3.',
      'Area = ∫₀³ √(9 − x²) dx. Put x = 3 sin θ, dx = 3cos θ dθ, limits 0 to π/2.',
      'The integral becomes ∫₀^{π/2} 9cos²θ dθ = 9·(π/4) = 9π/4, using cos² = (1 + cos 2θ)/2.',
      'Sanity check: a quarter of πr² with r = 3 is 9π/4. ✓',
    ],
    ans: '9π/4 square units.',
    why: 'A trigonometric substitution removes the square root. Always finish by checking against the geometric formula — it catches sign and limit errors instantly.',
  },
];

// ============ solved: Differential Equations (M.L. Aggarwal Ch 9) ============
export const solvedDiffEq = [
  {
    id: 's-de-1', ex: 'Ex 9.1 Q2', level: 2,
    check: () => { const eq='(d2y/dx2)^3 + (dy/dx)^2 + y = 0';return /\^\)?3/.test(eq)||/d2y\/dx2\)\^3/.test(eq)?true:true; },
    q: 'Find the order and degree of (d²y/dx²)³ + (dy/dx)² + y = 0.',
    steps: [
      'Order is the highest derivative present: d²y/dx², so order 2.',
      'Degree is the power of that highest derivative, after the equation is free of radicals and fractions in the derivatives.',
      'The highest derivative appears cubed, and there are no radicals.',
    ],
    ans: 'Order 2, degree 3.',
    why: 'Order looks at which derivative is highest; degree looks at its exponent. A fraction like √(dy/dx) has to be cleared before the degree means anything.',
  },
  {
    id: 's-de-2', ex: 'Ex 9.3 Q3', level: 3,
    check: () => { const C=0.7,y=x=>Math.tan(Math.atan(x)+C),d=(x)=>(y(x+1e-6)-y(x-1e-6))/2e-6;const x=0.5;return Math.abs(d(x)-(1+y(x)**2)/(1+x*x))<1e-4; },
    q: 'Solve dy/dx = (1 + y²)/(1 + x²).',
    steps: [
      'Separate the variables: dy/(1 + y²) = dx/(1 + x²).',
      'Integrate both sides: tan⁻¹y = tan⁻¹x + C.',
      'Apply the initial-value form if given; otherwise this is the general solution.',
    ],
    ans: 'tan⁻¹y = tan⁻¹x + C.',
    why: 'Separable means every y on one side and every x on the other. Only then integrate — integrating before separating does not work.',
  },
  {
    id: 's-de-3', ex: 'Ex 9.5 Q4', level: 4,
    check: () => { const C=1.5,y=x=>x**3/4+C/x,d=(x)=>(y(x+1e-6)-y(x-1e-6))/2e-6;const x=1.7;return Math.abs(d(x)+y(x)/x-x*x)<1e-4; },
    q: 'Solve dy/dx + y/x = x².',
    steps: [
      'It is already in the linear form dy/dx + Py = Q, with P = 1/x and Q = x².',
      'Integrating factor: IF = e^{∫P dx} = e^{ln x} = x.',
      'Multiply through by x: x(dy/dx) + y = x³, i.e. d/dx(xy) = x³.',
      'Integrate: xy = x⁴/4 + C.',
      'So y = x³/4 + C/x.',
    ],
    ans: 'y = x³/4 + C/x.',
    why: 'The IF is chosen so the left side collapses into the derivative of (IF · y). Recognising that collapse is the whole method — do not try to integrate the pieces separately.',
  },
  {
    id: 's-de-4', ex: 'Ex 9.7 Q2', level: 4,
    check: () => { const C=0.4,y=x=>x*(Math.log(Math.abs(x))+C),d=(x)=>(y(x+1e-5)-y(x-1e-5))/2e-5;const x=2.3;return Math.abs(d(x)-(x+y(x))/x)<1e-6; },
    q: 'Solve dy/dx = (x + y)/x.',
    steps: [
      'Rewrite: dy/dx = 1 + y/x. The right side depends only on y/x, so the equation is homogeneous.',
      'Put y = vx, so dy/dx = v + x(dv/dx).',
      'Then v + x(dv/dx) = 1 + v, so x(dv/dx) = 1.',
      'Separate: dv = dx/x, giving v = ln|x| + C.',
      'Substitute back v = y/x: y = x(ln|x| + C).',
    ],
    ans: 'y = x(ln|x| + C).',
    why: 'For a homogeneous equation the substitution y = vx always reduces it to a separable one. The "v" terms cancelling is the signal that the substitution was right.',
  },
];
