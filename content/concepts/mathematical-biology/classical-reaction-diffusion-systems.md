---
title: 자주 쓰는 반응확산 연립방정식
title_en: Classical Reaction–Diffusion Systems
aliases: [슈나켄베르크 모형, 그레이–스콧 모형, 피츠휴–나구모 방정식, 브뤼셀레이터, 확산이 있는 경쟁 모형, 확산이 있는 SIR 모형, Schnakenberg model, Gray–Scott model, FitzHugh–Nagumo equations, Brusselator, diffusive Lotka–Volterra competition, diffusive SIR model]
kind: definition
field: mathematical-biology
msc: ["35K57", "92C15", "92D25", "92E20"]
level: grad
summary: "물질이나 종이 둘인 반응확산 방정식 여섯 가지, 곧 경쟁, 전염병, 슈나켄베르크, 그레이–스콧, 피츠휴–나구모, 브뤼셀레이터의 반응항을 한자리에 적는다. 저마다 평형점을 모두 구하고, 없는 물질이 줄지 않는 성질이 있는지 확인하고, 무늬 계산에 쓸 선형화 행렬을 적는다."
requires: [reaction-diffusion-equation, mass-action-kinetics, chemical-reaction-network, competitive-lotka-volterra-classification, sir-epidemic-model, equilibrium-and-stability, jacobian-matrix, trace, determinant, asymptotic-stability-by-linearization, stability-of-planar-linear-systems, turing-instability-criterion, square-root-exists, real-number-arithmetic, order-properties-of-reals]
sources:
  - ref: gambino-lupo-sammartino-schnakenberg
    loc: "1절 식 (1.2) (p.2), 2절 식 (2.1)과 식 (2.2) 뒤의 행렬 (p.3), 식 (2.4) (p.4)"
    checked: original
    note: "(다)의 반응항, 양의 평형점 하나, 그 점에서의 야코비 행렬이 출처에 있다. 출처의 방정식은 한 물질의 기울기가 다른 물질을 움직이는 교차확산의 항을 더 가지고 있고, 이 항목은 그 항을 뺀다. 식 (2.4)의 임계값에서 교차확산의 계수를 0 으로 두면 예시 '슈나켄베르크 모형에서 무늬가 시작될 수 있는 확산계수의 비'의 비를 주는 식이 된다."
  - ref: dilao-reaction-diffusion-morphogenesis
    loc: "II장 C절 The Brusselator and the Ginzburg-Landau reaction-diffusion models, 반응 (18)과 식 (19)–(21), 그 뒤의 고정점과 안정의 조건 (p.9)"
    checked: original
    note: "출처의 비율상수 k₁, …, k₄ 를 모두 1 로 둔 것이 (바)이다. 출처의 고정점과 안정이 바뀌는 값 B = 1 + A² 은 (1)의 (바), (3)의 (ii)와 맞는다. 확인 질문 '브뤼셀레이터의 반응항을 내는 반응망을 적어 보라.'의 반응망은 출처의 반응 (18)에서 A, B 의 농도를 상수로 둔 것과 같다. 계산은 이 사이트에서 다시 했다."
  - ref: hansen-henningsson-peaceman-rachford
    loc: "6절 식 (6.4) (p.10)"
    checked: original
    note: "출처는 그레이–스콧 모형의 반응항을 두 상수 ℓ₁, ℓ₂ 로 적는다. 이 항목의 α₀ 가 ℓ₁, α₀ + β₀ 가 ℓ₂ 이다."
  - ref: krause-et-al-turing-systems
    loc: "3절 Figure 1 의 설명 (p.8)"
    checked: original
    note: "출처는 (다)의 반응항에서 a = 0.01, b = 1.7 로 두고 u = 1.71, v = 0.58138 인 평형점에서 계산을 시작한다. (1)의 (다)의 식에 넣은 값과 같다."
  - ref: kenne-sign-of-the-wave-speed
    loc: "1절 식 (1.1) (p.1)"
    checked: original
    note: "출처의 경쟁 방정식은 (가)에서 ρ = 1 이고 a 와 b 가 같은 수 k 인 경우이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$d_1$, $d_2$는 양수이다. 아래의 반응항 $(f_1, f_2) : \mathbb{R}^2 \to \mathbb{R}^2$마다 연립방정식
$$
\begin{aligned}
\partial_tu &= d_1\operatorname{lap} u + f_1(u, v), \\
\partial_tv &= d_2\operatorname{lap} v + f_2(u, v)
\end{aligned}
$$
를 생각한다. 그 해는 [[reaction-diffusion-equation|반응확산 방정식]]의 뜻이다. 공간을 지운 방정식 $u' = f_1(u, v)$, $v' = f_2(u, v)$의 평형점은 [[equilibrium-and-stability|평형점과 점근 안정]]의 것이다. 상수함수의 편도함수는 모두 $0$이므로, 평형점 $(u_*, v_*)$는 연립방정식의 상수인 해이고 거꾸로도 그렇다. 글자 $a$, $b$, $\gamma$의 뜻은 모형마다 다르다.

- (가) **경쟁 모형.** $a$, $b$, $\rho$는 양수이고
  $$
  \begin{aligned}
  f_1 &= u(1 - u - av), \\
  f_2 &= \rho v(1 - v - bu)
  \end{aligned}
  $$
  이다. 반응항은 [[competitive-lotka-volterra-classification|경쟁 모형의 네 가지 결말]]의 것이다.
- (나) **SIR 모형.** $\beta$, $\gamma$는 양수이고 $u$는 아직 걸리지 않은 사람, $v$는 감염된 사람의 밀도이며
  $$
  \begin{aligned}
  f_1 &= -\beta uv, \\
  f_2 &= \beta uv - \gamma v
  \end{aligned}
  $$
  이다. [[sir-epidemic-model|SIR 모형]]의 첫 두 성분이다.
- (다) **슈나켄베르크 모형**(Schnakenberg). $a \ge 0$, $b > 0$이고
  $$
  \begin{aligned}
  f_1 &= a - u + u^2v, \\
  f_2 &= b - u^2v
  \end{aligned}
  $$
  이다.
- (라) **그레이–스콧 모형**(Gray–Scott). $\alpha_0 > 0$, $\beta_0 \ge 0$이고
  $$
  \begin{aligned}
  f_1 &= -uv^2 + \alpha_0(1 - u), \\
  f_2 &= uv^2 - (\alpha_0 + \beta_0)v
  \end{aligned}
  $$
  이다. $\alpha_0$은 재료를 넣는 비율, $\beta_0$은 $v$가 없어지는 비율이다.
- (마) **피츠휴–나구모 모형**(FitzHugh–Nagumo). $0 < a < 1$이고 $\varepsilon$, $\gamma$는 양수이며
  $$
  \begin{aligned}
  f_1 &= u(1 - u)(u - a) - v, \\
  f_2 &= \varepsilon(u - \gamma v)
  \end{aligned}
  $$
  이다. $v$는 $u$의 뒤를 따라 커지며 $u$를 끌어내리는 양이다.
- (바) **브뤼셀레이터**(Brusselator). $A$, $B$는 양수이고
  $$
  \begin{aligned}
  f_1 &= A - (B + 1)u + u^2v, \\
  f_2 &= Bu - u^2v
  \end{aligned}
  $$
  이다.

다음이 성립한다.

1. (**평형점**) 평형점은 다음이 전부이다. (가)에서는 $u, v \ge 0$인 것만, 나머지에서는 $\mathbb{R}^2$ 전체에서 찾는다.
   - (가) $u, v \ge 0$인 평형점은 경쟁 모형의 네 가지 결말의 (1)의 (i), (ii)의 것이다.
   - (나) $v = 0$인 점 $(u, 0)$ 전체.
   - (다) $\Bigl(a + b,\ \dfrac{b}{(a + b)^2}\Bigr)$ 하나.
   - (라) $(1, 0)$은 늘 평형점이다. 나머지 평형점의 개수는 $\alpha_0 > 4(\alpha_0 + \beta_0)^2$이면 둘, 두 쪽이 같으면 하나, $\alpha_0 < 4(\alpha_0 + \beta_0)^2$이면 없다. 있으면 그것은
     $$
     u^2 - u + \frac{(\alpha_0 + \beta_0)^2}{\alpha_0} = 0
     $$
     의 근 $u$와 $v = \dfrac{\alpha_0 + \beta_0}{u}$이고, $0 < u < 1$, $v > 0$이다.
   - (마) $(0, 0)$은 늘 평형점이다. 나머지 평형점의 개수는 $\gamma(1 - a)^2 > 4$이면 둘, 두 쪽이 같으면 하나, $\gamma(1 - a)^2 < 4$이면 없다. 있으면 그것은 $(1 - u)(u - a) = \dfrac{1}{\gamma}$인 $u$와 $v = \dfrac{u}{\gamma}$이고 $a < u < 1$이다.
   - (바) $\Bigl(A,\ \dfrac{B}{A}\Bigr)$ 하나.
2. (**준양성**) (가), (나), (다), (라), (바)의 반응항은 [[mass-action-kinetics|질량작용 반응항의 부호와 보존량]]의 뜻으로 준양성이고, (마)의 반응항은 준양성이 아니다. 또 (나)에서 $f_1 + f_2 = -\gamma v$이다.
3. (**선형화**) 평형점에서의 [[jacobian-matrix|야코비 행렬]]을 $J$라 하자.
   - (i) (다)의 평형점에서
     $$
     J = \begin{pmatrix} \frac{b - a}{a + b} & (a + b)^2 \\[1ex] -\frac{2b}{a + b} & -(a + b)^2 \end{pmatrix}
     $$
     이고 $\det J = (a + b)^2 > 0$이다. $\operatorname{tr} J < 0$인 것은 정확히 $b - a < (a + b)^3$일 때이다.
   - (ii) (바)의 평형점에서
     $$
     J = \begin{pmatrix} B - 1 & A^2 \\ -B & -A^2 \end{pmatrix}
     $$
     이고 $\det J = A^2 > 0$이다. $\operatorname{tr} J < 0$인 것은 정확히 $B < 1 + A^2$일 때이다.
   - (iii) (i), (ii)에서 $\operatorname{tr} J < 0$이면 그 평형점은 공간을 지운 방정식의 점근 안정인 평형점이다.
:::

:::english
Let $d_1$, $d_2$ be positive. For each of the reaction terms $(f_1, f_2) : \mathbb{R}^2 \to \mathbb{R}^2$ below consider the system $\partial_tu = d_1\operatorname{lap} u + f_1(u, v)$, $\partial_tv = d_2\operatorname{lap} v + f_2(u, v)$, with solutions in the sense of the entry on reaction–diffusion equations. Equilibria of the equations without space, $u' = f_1(u, v)$, $v' = f_2(u, v)$, are those of the entry on equilibria. Since all partial derivatives of a constant vanish, the equilibria $(u_*, v_*)$ are exactly the constant solutions of the system. The letters $a$, $b$, $\gamma$ mean different things in different models.

- (a) **Competition.** $a$, $b$, $\rho$ are positive, $f_1 = u(1 - u - av)$ and $f_2 = \rho v(1 - v - bu)$. The reaction terms are those of the entry on the four outcomes of competition.
- (b) **SIR.** $\beta$, $\gamma$ are positive, $u$ is the density of susceptibles, $v$ that of infected people, $f_1 = -\beta uv$ and $f_2 = \beta uv - \gamma v$. These are the first two components of the SIR model.
- (c) **Schnakenberg.** $a \ge 0$, $b > 0$, $f_1 = a - u + u^2v$ and $f_2 = b - u^2v$.
- (d) **Gray–Scott.** $\alpha_0 > 0$, $\beta_0 \ge 0$, $f_1 = -uv^2 + \alpha_0(1 - u)$ and $f_2 = uv^2 - (\alpha_0 + \beta_0)v$. Here $\alpha_0$ is the feed rate and $\beta_0$ the rate at which $v$ is removed.
- (e) **FitzHugh–Nagumo.** $0 < a < 1$, $\varepsilon$ and $\gamma$ are positive, $f_1 = u(1 - u)(u - a) - v$ and $f_2 = \varepsilon(u - \gamma v)$. The quantity $v$ grows after $u$ and pulls $u$ down.
- (f) **Brusselator.** $A$, $B$ are positive, $f_1 = A - (B + 1)u + u^2v$ and $f_2 = Bu - u^2v$.

The following hold.

1. (Equilibria) The equilibria are exactly the following, among points with $u, v \ge 0$ in (a) and in all of $\mathbb{R}^2$ in the other models.
   - (a) The equilibria with $u, v \ge 0$ are those of (1)(i), (ii) of the entry on the four outcomes of competition.
   - (b) All points $(u, 0)$ with $v = 0$.
   - (c) The single point $\bigl(a + b,\ b/(a + b)^2\bigr)$.
   - (d) $(1, 0)$ is always an equilibrium. The number of the others is two if $\alpha_0 > 4(\alpha_0 + \beta_0)^2$, one if the two sides are equal, and zero if $\alpha_0 < 4(\alpha_0 + \beta_0)^2$. They are given by the roots $u$ of $u^2 - u + (\alpha_0 + \beta_0)^2/\alpha_0 = 0$ and $v = (\alpha_0 + \beta_0)/u$, and satisfy $0 < u < 1$, $v > 0$.
   - (e) $(0, 0)$ is always an equilibrium. The number of the others is two if $\gamma(1 - a)^2 > 4$, one if the two sides are equal, and zero if $\gamma(1 - a)^2 < 4$. They are given by $(1 - u)(u - a) = 1/\gamma$ and $v = u/\gamma$, and satisfy $a < u < 1$.
   - (f) The single point $(A, B/A)$.
2. (Quasi-positivity) The reaction terms (a), (b), (c), (d), (f) are quasi-positive in the sense of the entry on mass-action reaction terms, and (e) is not. Moreover $f_1 + f_2 = -\gamma v$ in (b).
3. (Linearization) Let $J$ be the Jacobian matrix at the equilibrium.
   - (i) At the equilibrium of (c) the matrix $J$ is the one displayed above, and $\det J = (a + b)^2 > 0$. We have $\operatorname{tr} J < 0$ exactly when $b - a < (a + b)^3$.
   - (ii) At the equilibrium of (f) the matrix $J$ is the one displayed above, and $\det J = A^2 > 0$. We have $\operatorname{tr} J < 0$ exactly when $B < 1 + A^2$.
   - (iii) If $\operatorname{tr} J < 0$ in (i) or (ii), the equilibrium is an asymptotically stable equilibrium of the equations without space.
:::

## 직관

여섯 모형은 크게 세 무리입니다. (가)와 (나)는 생물의 수를 셉니다. 경쟁하는 두 종은 서로의 자리를 빼앗고, 병은 걸리지 않은 사람을 재료로 번집니다. (다), (라), (바)는 화학 반응에서 나왔습니다. 셋 모두 $u^2v$나 $uv^2$이 들어 있는데, 한 물질이 둘이 있어야 그 물질 하나를 더 만든다는 뜻입니다. 모일수록 더 잘 모이는 물질과 그 재료가 짝을 이루는 구조이고, 퍼지는 빠르기가 크게 다를 때 무늬가 생길 수 있는 후보입니다. (마)는 신경의 신호를 본뜬 것으로, $v$가 없으면 문턱이 있는 쌍안정형 방정식입니다. 뒤늦게 따라오는 $v$가 켜진 상태를 다시 끕니다.

평형점을 세는 것이 첫 일입니다. 평형점은 공간 어디에서나 같은 값으로 가만히 있는 해이고, 나머지 이야기는 대개 그 둘레에서 시작하거나 두 평형점 사이를 잇습니다. 다음 일은 농도가 음수가 되지 않는지 보는 것인데, 반응항의 부호를 축에서만 확인하면 됩니다. (마)의 두 변수는 농도가 아니라 전위와 회복의 정도이므로 음수가 되어도 이상하지 않습니다.

## 증명

:::idea
두 식을 더하거나 한 식을 다른 식에 넣어 변수를 하나 없애면 모두 이차방정식까지의 문제가 됩니다.
:::

:::hint
(라)에서 $v \ne 0$이면 둘째 식을 $v$로 나눌 수 있습니다. 그러면 $uv$의 값이 정해집니다.
:::

:::proof
**1의 증명.** (가) 반응항이 같으므로 인용한 것이다. (나) $f_2 = 0$과 $f_1 = 0$을 더하면 $-\gamma v = 0$이므로 $v = 0$이고, $v = 0$이면 둘 다 $0$이다. (다) $f_1 + f_2 = a + b - u$이므로 $u = a + b > 0$이고, $f_2 = 0$에서 $v = b/(a + b)^2$이다. 이 점에서 두 식은 $0$이다. (바) $f_1 + f_2 = A - u$이므로 $u = A$이고 $f_2 = A(B - Av) = 0$에서 $v = B/A$이다.

(라) $s = \alpha_0 + \beta_0 > 0$이라 하자. $f_2 = v(uv - s)$이다. $v = 0$이면 $f_1 = \alpha_0(1 - u) = 0$에서 $u = 1$이다. $v \ne 0$이면 $uv = s$이므로 $u \ne 0$, $v = s/u$이고 $f_1 = -sv + \alpha_0(1 - u) = 0$에 $u/\alpha_0$을 곱하면
$$
u(1 - u) = \frac{s^2}{\alpha_0}
$$
이다. 거꾸로 이 식의 근 $u$는 $u(1 - u) > 0$이므로 $0 < u < 1$이고, $v = s/u > 0$으로 두면 두 식이 모두 $0$이다. 이차방정식의 판별식은 $1 - 4s^2/\alpha_0$이다.

(마) $f_2 = 0$에서 $u = \gamma v$이고, $f_1 = 0$은 $u\bigl((1 - u)(u - a) - 1/\gamma\bigr) = 0$이 된다. $u = 0$이면 $v = 0$이다. 둘째 인수가 $0$이면 $(1 - u)(u - a) = 1/\gamma > 0$이므로 $a < u < 1$이고 특히 $u \ne 0$이다. 이 식은 $u^2 - (1 + a)u + a + 1/\gamma = 0$이고 판별식은
$$
\begin{aligned}
&(1 + a)^2 - 4a - \frac{4}{\gamma} \\
&\quad = (1 - a)^2 - \frac{4}{\gamma}
\end{aligned}
$$
이다.

**2의 증명.** $u = 0$, $v \ge 0$에서 $f_1$의 값은 차례로 (가) $0$, (나) $0$, (다) $a$, (라) $\alpha_0$, (바) $A$이다. $v = 0$, $u \ge 0$에서 $f_2$의 값은 차례로 $0$, $0$, $b$, $0$, $Bu$이다. 모두 $0$ 이상이다. (마)에서는 $u = 0$, $v = 1$일 때 $f_1 = -1 < 0$이다. 마지막 식은 더하면 나온다.

**3의 증명.** (i) 편도함수는 $\partial_uf_1 = -1 + 2uv$, $\partial_vf_1 = u^2$, $\partial_uf_2 = -2uv$, $\partial_vf_2 = -u^2$이고, 평형점에서 $uv = b/(a + b)$, $u^2 = (a + b)^2$이다. $-1 + 2b/(a + b) = (b - a)/(a + b)$이다. 행렬식은
$$
\begin{aligned}
\det J &= -(b - a)(a + b) + 2b(a + b) \\
&= (a + b)^2
\end{aligned}
$$
이고, $\operatorname{tr} J = \frac{b - a}{a + b} - (a + b)^2$에 $a + b > 0$을 곱하면 조건을 얻는다. (ii) 편도함수는 $-(B + 1) + 2uv$, $u^2$, $B - 2uv$, $-u^2$이고 평형점에서 $uv = B$, $u^2 = A^2$이다. $\det J = -(B - 1)A^2 + BA^2 = A^2$이고 $\operatorname{tr} J = B - 1 - A^2$이다.

(iii) $\operatorname{tr} J < 0 < \det J$이면 [[stability-of-planar-linear-systems|평면 선형 연립 방정식의 점근 안정 판정]]의 (1)에 의해 특성다항식의 모든 복소수 근의 실수부가 음수이고, [[asymptotic-stability-by-linearization|선형화에 의한 점근 안정 판정]]의 (1)에 의해 점근 안정이다.
:::

## 예시와 반례

:::example[슈나켄베르크 모형에서 무늬가 시작될 수 있는 확산계수의 비]
$a = \frac{1}{10}$, $b = \frac{9}{10}$이면 $a + b = 1$이고 평형점은 $(1, \frac{9}{10})$,
$$
J = \begin{pmatrix} \frac{4}{5} & 1 \\ -\frac{9}{5} & -1 \end{pmatrix}
$$
입니다. $\operatorname{tr} J = -\frac{1}{5}$, $\det J = 1$이므로 확산이 없으면 안정입니다. 왼쪽 위의 성분이 양수이므로 [[turing-instability-criterion|튜링 불안정성의 판정]]의 (4)의 (i)에 의해, 튜링 불안정성이 있는 것은 정확히
$$
\begin{aligned}
\frac{d_2}{d_1} &> \left(\frac{1 + \sqrt{9/5}}{4/5}\right)^2 \\
&\approx 8.57
\end{aligned}
$$
일 때입니다. 재료 $v$가 $u$보다 여덟아홉 배 넘게 빨리 퍼져야 합니다.
:::

:::example[그레이–스콧 모형의 세 평형점]
$\alpha_0 = \beta_0 = \frac{1}{20}$이면 $4(\alpha_0 + \beta_0)^2 = \frac{1}{25} < \frac{1}{20}$이므로 $(1, 0)$ 말고 평형점이 둘 있습니다. $u^2 - u + \frac{1}{5} = 0$의 근은 $\frac{5 \pm \sqrt{5}}{10}$, 곧 약 $0.724$와 $0.276$이고 $v = \frac{1}{10u}$은 약 $0.138$과 $0.362$입니다. $\alpha_0 = \frac{1}{25}$, $\beta_0 = \frac{3}{50}$이면 두 쪽이 모두 $\frac{1}{25}$로 같아서 $(\frac{1}{2}, \frac{1}{5})$ 하나만 더 있습니다.
:::

:::counterexample[공간을 지운 방정식에서도 첫 성분이 음수가 되는 모형]
(마)에서 $(u, v) = (0, 1)$에서 출발하면 처음에 $u' = -1$이므로 $u$는 곧바로 음수가 됩니다. 반응항이 준양성이 아니라는 말이 뜻하는 일입니다. 이 모형에 농도에 대한 정리를 쓰면 안 됩니다. 처음 값이 $0$ 이상이라는 것이 그 뒤를 보장하지 않습니다.
:::

## 확인 질문

:::check[슈나켄베르크 모형에서 a = 0 이면 평형점이 안정일 조건은 무엇인가? a 가 0 일 때도 준양성인가?]
$a = 0$이면 평형점은 $(b, 1/b)$이고 조건 $b - a < (a + b)^3$은 $b < b^3$, 곧 $b > 1$입니다. 이때 $\operatorname{tr} J = 1 - b^2 < 0$입니다. $u = 0$에서 $f_1 = a = 0$이므로 여전히 준양성입니다. 다만 이때는 $u = 0$, $v = bt$처럼 $u$ 없이 $v$만 늘어나는 해도 있습니다.
:::

:::check[브뤼셀레이터의 반응항을 내는 반응망을 적어 보라.]
$0 \to X_1$(비율 $A$), $X_1 \to 0$(비율 $1$), $X_1 \to X_2$(비율 $B$), $2X_1 + X_2 \to 3X_1$(비율 $1$)입니다. 차례로 $(A, 0)$, $(-u, 0)$, $(-Bu, Bu)$, $(u^2v, -u^2v)$를 더하므로 합은 (바)입니다. 피츠휴–나구모 모형은 준양성이 아니므로 이런 반응망이 없습니다.
:::
