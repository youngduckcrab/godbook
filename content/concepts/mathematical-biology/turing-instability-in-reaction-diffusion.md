---
title: 확산이 만드는 불안정
title_en: Instability Created by Diffusion
aliases: [반응확산 방정식의 튜링 불안정성, 선형화된 반응확산 방정식, Turing instability in reaction–diffusion, linearized reaction–diffusion system]
kind: theorem
field: mathematical-biology
msc: ["35K57", "92C15", "34D20"]
level: undergrad
proof: full
summary: "반응만 있을 때 점근 안정인 평형점에 확산을 더한다. 구간 위의 선형화된 반응확산 방정식에서는 코사인 꼴의 해마다 행렬 하나가 성장을 정하고, 튜링 불안정성이 있고 구간이 충분히 길면 한없이 커지는 해가 있다. 이웃한 칸 사이로만 퍼지는 비선형 상미분방정식에서는 고른 상태가 실제로 불안정해지는 조건을 라플라스 사상의 고윳값으로 적는다."
requires: [turing-instability-criterion, chemical-reaction-network, deficiency-of-a-reaction-network, kernel-of-a-weakly-reversible-network, set, function, matrix, matrix-vector-product, matrix-in-bases, standard-inner-product, orthonormal-basis, eigenvalue-and-eigenvector, eigenvalue-iff-root, characteristic-polynomial, block-triangular-determinant, spectral-theorem, symmetric-weight-operators, ordered-eigenvalues, complex-number, complex-polynomial-function, growth-of-complex-polynomial, complex-roots-of-characteristic-polynomial, archimedean-property, square-root-exists, order-properties-of-reals, exponential-function, cosine-and-sine, definition-of-pi, derivatives-of-cosine-and-sine, derivative, derivative-rules, partial-derivative, partial-differential-equation, heat-equation-on-an-interval, separated-solutions-of-the-heat-equation, open-set-in-metric-space, continuity-of-maps-into-rn, continuously-differentiable-map, rules-for-k-times-continuously-differentiable-maps, continuously-differentiable-maps-are-locally-lipschitz, total-derivative, jacobian-matrix, properties-of-matrix-exponential, constant-coefficient-linear-system, eigenvalue-method, stability-of-linear-systems, equilibrium-and-stability, linearization-at-an-equilibrium, instability-by-linearization, asymptotic-stability-by-linearization]
sources:
  - ref: krause-et-al-turing-systems
    loc: "2절 (a) 식 (2.1)–(2.5) (pp.3–4)와 선형 이론의 한계에 관한 논의 (p.5), 2절 (b) 식 (2.6)–(2.7) (p.6), 3절 (b) 식 (3.1) (pp.7–8), Figure 1 의 설명 (p.8)"
    checked: original
    note: "(1)은 출처의 계산을 한 차원 구간의 코사인 꼴 해로 적은 것이고, (2)는 식 (3.1)의 그래프 위의 방정식에서 물질이 둘인 경우이다. 출처는 고유벡터로 나누면 같은 관계식을 얻는다고 적는다. 이 항목은 길이 ℓ의 조건 (1)의 (v)와 (2)를 직접 증명한다. 예시 '반응망에서 나온 예'의 반응식은 Figure 1 의 설명에 적힌 슈나켄베르크 방정식과 같은 꼴이고 상수는 다르다. 예시 '두 칸'은 p.7 이 말하는, 튜링이 다룬 고리 모양으로 이어진 칸들의 방정식과 같은 발상이다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-02
added: 2027-01-01
---

:::statement
$U$는 $\mathbb{R}^2$의 열린집합이고 $f : U \to \mathbb{R}^2$은 [[continuously-differentiable-map|연속미분가능]]하며, $q \in U$이고 $f(q) = 0$이라 하자. $J = [Df(q)]$는 [[jacobian-matrix|야코비 행렬]]이고 $\operatorname{tr} J < 0 < \det J$라 하자. $d_1$, $d_2$는 양수이고 $D = \operatorname{diag}(d_1, d_2)$이다. $0$ 이상인 실수 $\rho$에 대한 $J_\rho = J - \rho D$와 튜링 불안정성, 튜링 불안정성이 있을 때의 $\rho_-$, $\rho_+$는 [[turing-instability-criterion|튜링 불안정성의 판정]]의 것이다. 안정, 점근 안정, 불안정은 [[equilibrium-and-stability|평형점과 점근 안정]]의 것이다. [[asymptotic-stability-by-linearization|선형화에 의한 점근 안정 판정]]에 의해 $q$는 $x' = f(x)$의 점근 안정인 평형점이다.

**선형화된 반응확산 방정식.** $\ell$이 양수이고 $E = [0, \ell] \times [0, \infty)$, $G = (0, \ell) \times (0, \infty)$라 하자. 점을 $(x, t)$로 쓰고, 편도함수는 [[partial-differential-equation|편미분방정식과 고전적 해]]에서처럼 $\partial_1$, $\partial_2$로 쓴다. 함수 $w = (w_1, w_2) : E \to \mathbb{R}^2$이 구간 $[0, \ell]$ 위의 **선형화된 반응확산 방정식**의 **노이만 문제의 해**라는 것은 정확히 다음이 성립할 때이다. $i \in \{1, 2\}$이다.
- (가) $w_1$, $w_2$는 $E$에서 연속이다.
- (나) $G$에서 $\partial_1w_i$, $\partial_2w_i$, $\partial_1\partial_1w_i$가 있고 연속이며
  $$
  \partial_2w_i = d_i\,\partial_1\partial_1w_i + (Jw)_i
  $$
  이다.
- (다) 모든 $t > 0$에서, $x$에서의 값이 $w_i(x, t)$인 함수 $[0, \ell] \to \mathbb{R}$는 $0$과 $\ell$에서 미분가능하고 그 미분계수는 $0$이다.

(나)는 고전적 해의 뜻이고 (다)는 [[heat-equation-on-an-interval|구간 위의 열방정식의 초기–경계값 문제]]에서와 같은 노이만 경계조건이다. $0$ 이상인 정수 $k$에 대하여 $\rho(k) = (k\pi/\ell)^2$이라 하자.

1. (코사인 꼴의 해) $k$가 $0$ 이상인 정수이고 $v \in \mathbb{R}^2$라 하자.
   - (i) $(x, t) \in E$에서의 값이
     $$
     w(x, t) = \cos\frac{k\pi x}{\ell}\,\exp(tJ_{\rho(k)})v
     $$
     인 $w$는 노이만 문제의 해이다.
   - (ii) $\det J_{\rho(k)} < 0$이면 $J_{\rho(k)}$에 양수인 고윳값 $\lambda$가 있다. $v$가 $\lambda$에 속하는 고유벡터이면 (i)의 해는 $\exp(\lambda t)\cos(k\pi x/\ell)v$이고, $\lVert w(0, t) \rVert$는 $t$가 $\infty$로 갈 때 한없이 커진다. $v$는 얼마든지 작게 잡을 수 있다.
   - (iii) $0 < \det J_{\rho(k)}$이면 양수 $C$, $\kappa$가 있어, 모든 $v \in \mathbb{R}^2$와 $(x, t) \in E$에서 (i)의 해는 $\lVert w(x, t) \rVert \le C\exp(-\kappa t)\lVert v \rVert$이다. 특히 $x$에 관계없는 해, 곧 $k = 0$인 해가 그렇다.
   - (iv) $\det J_{\rho(k)} = 0$이면 모든 $v$에서 (i)의 해는 유계이고, $v \ne 0$을 시간에 따라 변하지 않는 해가 되도록 잡을 수 있다.
   - (v) (구간의 길이) $(J, D)$에 튜링 불안정성이 없으면 (ii)인 $k$는 없다. 튜링 불안정성이 있으면, (ii)인 $k$가 있는 것은 정확히 어떤 자연수 $k$에서
     $$
     \frac{k\pi}{\sqrt{\rho_+}} < \ell < \frac{k\pi}{\sqrt{\rho_-}}
     $$
     일 때이다. 따라서 $\ell \le \pi/\sqrt{\rho_+}$이면 (ii)인 $k$가 없고, $\ell > \pi/(\sqrt{\rho_+} - \sqrt{\rho_-})$이면 있다.

**칸 사이의 확산.** $n$은 자연수이고 $b$는 $\{1, \dots, n\}$ 위의 [[symmetric-weight-operators|대칭 무게]]로서 모든 값이 $0$ 이상이라 하자. $\theta_1, \dots, \theta_n$은 그 라플라스 사상 $\mathrm{L}_b$의 [[ordered-eigenvalues|크기순 고윳값]]을 작은 것부터 적은 것이다. 이 수들은 모두 $0$ 이상이고 $\theta_1 = 0$이다(아래 증명). $\mathbb{R}^{2n}$의 점 $z$의 **$i$번째 칸**을 $z^{(i)} = (z_{2i-1}, z_{2i}) \in \mathbb{R}^2$라 하고, $U_n$을 모든 칸이 $U$에 드는 $z$ 전체의 집합이라 하자. $F : U_n \to \mathbb{R}^{2n}$을, $i$번째 칸이
$$
\begin{aligned}
F(z)^{(i)} &= f(z^{(i)}) \\
&\quad - D\sum_{j=1}^{n} b(i, j)\bigl(z^{(i)} - z^{(j)}\bigr)
\end{aligned}
$$
가 되도록 정한다. $p \in U$에 대하여 모든 칸이 $p$인 점을 $\hat{p}$로 쓴다.

2. (칸이 $n$개인 비선형 방정식) $U_n$은 열린집합이고 $F$는 연속미분가능하며 평형점과 점근 안정의 가정을 만족한다. $\hat{q}$는 $z' = F(z)$의 평형점이다.
   - (i) (고른 상태는 고르게 남는다) $p \in U$이고 $\varphi$가 $p$에서 출발한 $x' = f(x)$의 최대 해이면, 모든 칸이 $\varphi(t)$인 곡선은 $\hat{p}$에서 출발한 $z' = F(z)$의 해이다.
   - (ii) (고윳값) $A = [DF(\hat{q})]$라 하자. 복소수 $\lambda$가 $A$의 특성다항식의 복소수 근인 것은 정확히 어떤 $j \in \{1, \dots, n\}$에서 $\lambda$가 $J_{\theta_j}$의 특성다항식의 복소수 근일 때이다.
   - (iii) (불안정) $\det J_{\theta_j} < 0$인 $j$가 있으면 $\hat{q}$는 불안정이다. 튜링 불안정성이 있을 때 이 조건은 $\rho_- < \theta_j < \rho_+$인 $j$가 있다는 것이다.
   - (iv) (점근 안정) 모든 $j$에서 $0 < \det J_{\theta_j}$이면 $\hat{q}$는 점근 안정이다. 튜링 불안정성이 있을 때 이 조건은 모든 $j$에서 $\theta_j < \rho_-$이거나 $\rho_+ < \theta_j$라는 것이다.
:::

:::english
Let $U$ be an open subset of $\mathbb{R}^2$, let $f : U \to \mathbb{R}^2$ be continuously differentiable, and let $q \in U$ with $f(q) = 0$. Let $J = [Df(q)]$ be the Jacobian matrix and suppose $\operatorname{tr} J < 0 < \det J$. Let $d_1$, $d_2$ be positive and $D = \operatorname{diag}(d_1, d_2)$. The matrices $J_\rho = J - \rho D$ for real $\rho \ge 0$, Turing instability, and the numbers $\rho_-$, $\rho_+$ when there is a Turing instability are as in the item on the criterion for Turing instability. Stability, asymptotic stability and instability are as in the item on equilibrium points. By the theorem on asymptotic stability by linearization, $q$ is an asymptotically stable equilibrium point of $x' = f(x)$.

**The linearized reaction–diffusion system.** Let $\ell$ be positive, $E = [0, \ell] \times [0, \infty)$ and $G = (0, \ell) \times (0, \infty)$. We write points as $(x, t)$ and partial derivatives as $\partial_1$, $\partial_2$. A function $w = (w_1, w_2) : E \to \mathbb{R}^2$ is a **solution of the Neumann problem** for the **linearized reaction–diffusion system** on $[0, \ell]$ if and only if the following hold, where $i \in \{1, 2\}$.
- (a) $w_1$, $w_2$ are continuous on $E$.
- (b) On $G$ the derivatives $\partial_1w_i$, $\partial_2w_i$, $\partial_1\partial_1w_i$ exist and are continuous, and
  $$
  \partial_2w_i = d_i\,\partial_1\partial_1w_i + (Jw)_i.
  $$
- (c) For all $t > 0$ the function $[0, \ell] \to \mathbb{R}$ with value $w_i(x, t)$ at $x$ is differentiable at $0$ and $\ell$ with derivative $0$.

Condition (b) is the meaning of a classical solution and (c) is the Neumann boundary condition. For an integer $k \ge 0$ put $\rho(k) = (k\pi/\ell)^2$.

1. (Solutions of cosine form) Let $k \ge 0$ be an integer and $v \in \mathbb{R}^2$.
   - (i) The function $w$ with value
     $$
     w(x, t) = \cos\frac{k\pi x}{\ell}\,\exp(tJ_{\rho(k)})v
     $$
     at $(x, t) \in E$ is a solution of the Neumann problem.
   - (ii) If $\det J_{\rho(k)} < 0$, then $J_{\rho(k)}$ has a positive eigenvalue $\lambda$. If $v$ is an eigenvector for $\lambda$, the solution in (i) is $\exp(\lambda t)\cos(k\pi x/\ell)v$, and $\lVert w(0, t) \rVert$ grows without bound as $t$ tends to $\infty$. The vector $v$ can be chosen as small as we like.
   - (iii) If $0 < \det J_{\rho(k)}$, then there are positive $C$, $\kappa$ such that for all $v \in \mathbb{R}^2$ and $(x, t) \in E$ the solution in (i) satisfies $\lVert w(x, t) \rVert \le C\exp(-\kappa t)\lVert v \rVert$. This holds in particular for the solutions not depending on $x$, those with $k = 0$.
   - (iv) If $\det J_{\rho(k)} = 0$, then the solution in (i) is bounded for every $v$, and some $v \ne 0$ gives a solution not depending on time.
   - (v) (The length of the interval) If $(J, D)$ has no Turing instability, no $k$ is as in (ii). If it has one, there is a $k$ as in (ii) if and only if for some natural number $k$
     $$
     \frac{k\pi}{\sqrt{\rho_+}} < \ell < \frac{k\pi}{\sqrt{\rho_-}}.
     $$
     Hence there is no such $k$ if $\ell \le \pi/\sqrt{\rho_+}$, and there is one if $\ell > \pi/(\sqrt{\rho_+} - \sqrt{\rho_-})$.

**Diffusion between cells.** Let $n$ be a natural number and let $b$ be a symmetric weight on $\{1, \dots, n\}$ all of whose values are at least $0$. Let $\theta_1, \dots, \theta_n$ be the eigenvalues of its Laplacian operator $\mathrm{L}_b$, listed from the smallest. They are all at least $0$ and $\theta_1 = 0$ (see the proof). For a point $z$ of $\mathbb{R}^{2n}$ call $z^{(i)} = (z_{2i-1}, z_{2i}) \in \mathbb{R}^2$ its **$i$-th cell**, and let $U_n$ be the set of all $z$ whose cells all lie in $U$. Define $F : U_n \to \mathbb{R}^{2n}$ by letting its $i$-th cell be
$$
\begin{aligned}
F(z)^{(i)} &= f(z^{(i)}) \\
&\quad - D\sum_{j=1}^{n} b(i, j)\bigl(z^{(i)} - z^{(j)}\bigr).
\end{aligned}
$$
For $p \in U$ write $\hat{p}$ for the point all of whose cells are $p$.

2. (The nonlinear equation with $n$ cells) The set $U_n$ is open, and $F$ is continuously differentiable and satisfies the assumptions of the item on equilibrium points. The point $\hat{q}$ is an equilibrium point of $z' = F(z)$.
   - (i) (Uniform states stay uniform) If $p \in U$ and $\varphi$ is the maximal solution of $x' = f(x)$ starting at $p$, then the curve all of whose cells are $\varphi(t)$ is a solution of $z' = F(z)$ starting at $\hat{p}$.
   - (ii) (Eigenvalues) Let $A = [DF(\hat{q})]$. A complex number $\lambda$ is a complex root of the characteristic polynomial of $A$ if and only if for some $j \in \{1, \dots, n\}$ it is a complex root of the characteristic polynomial of $J_{\theta_j}$.
   - (iii) (Instability) If $\det J_{\theta_j} < 0$ for some $j$, then $\hat{q}$ is unstable. When there is a Turing instability, this condition says that $\rho_- < \theta_j < \rho_+$ for some $j$.
   - (iv) (Asymptotic stability) If $0 < \det J_{\theta_j}$ for all $j$, then $\hat{q}$ is asymptotically stable. When there is a Turing instability, this condition says that for every $j$ either $\theta_j < \rho_-$ or $\rho_+ < \theta_j$.
:::

## 직관

두 물질이 어디에나 고르게 $q$만큼 있다고 합시다. 반응만 보면 이 상태는 점근 안정이고, 확산은 차이를 없앱니다. 그런데 둘을 함께 놓으면 고른 상태가 흔들릴 수 있습니다.

고른 상태에서 조금 벗어난 차이를 $w$라 하고, 반응 $f(q + w)$를 $Jw$로 바꾸면 선형화된 방정식이 나옵니다. 차이가 코사인 물결 모양이면 확산은 그 모양을 바꾸지 않습니다. 두 번 미분하면 $-\rho(k)$배가 될 뿐입니다. 끝에서 기울기가 $0$인 [[separated-solutions-of-the-heat-equation|열방정식의 변수분리해]]가 코사인 꼴인 것과 같은 까닭입니다. 그래서 물결 하나하나가 따로 움직이고, 그 크기는 행렬 $J_{\rho(k)}$가 정하는 평면의 선형 방정식을 따릅니다. 어떤 물결이 자라는지는 $\rho(k)$가 $\rho_-$와 $\rho_+$ 사이에 드는지로 정해집니다.

구간이 짧으면 맞는 물결이 없습니다. 끝에서 기울기가 $0$인 물결 가운데 고르지 않은 것은 가장 긴 것도 반 파장이 $\ell$인데, 그것이 이미 너무 잘아서 확산이 지워 버립니다.

칸으로 나눈 방정식에서는 라플라스 사상의 고유벡터가 물결의 일을 합니다. 이쪽은 상미분방정식이므로 선형화의 정리를 쓸 수 있고, 원래의 비선형 방정식에서 고른 상태가 불안정하다고 말할 수 있습니다. 구간 위의 방정식에서는 선형화된 방정식의 해만 말합니다. 비선형 편미분방정식의 해가 어떻게 되는지는 이 정리가 답하지 않습니다. 그 방정식에서 고른 상태가 불안정하다는 것은 뒤의 [[nonlinear-turing-instability|비선형 방정식의 튜링 불안정성]]이 증명합니다.

## 증명

:::idea
확산을 대각화하는 방향(구간에서는 코사인, 칸에서는 라플라스 사상의 고유벡터)으로 나누면 방정식이 $2 \times 2$ 행렬 $J_\rho$ 하나씩으로 갈라진다. 나머지는 튜링 불안정성의 판정을 읽는 일이다.
:::

:::hint
(1)의 (i)에서 $\partial_1\partial_1$은 코사인에 $-\rho(k)$를 곱한다. 그러면 오른쪽은 $(J - \rho(k)D)w$이다.
:::

:::hint
(2)의 (ii)에서 $\mathrm{L}_bg = \theta g$인 $g \in \mathbb{R}^n$과 $a \in \mathbb{R}^2$에 대하여, $i$번째 칸이 $g_ia$인 벡터에 $A$를 곱해 보라.
:::

:::proof
**(1)** (i) $\eta(t) = \exp(tJ_{\rho(k)})v$라 하자. [[constant-coefficient-linear-system|상수계수 선형 연립 방정식]]의 (3)에 의해 $\eta$는 $\mathbb{R}$에서 미분가능하고 $\eta' = J_{\rho(k)}\eta$이므로 $\eta'$도 연속이다. $C(x) = \cos(k\pi x/\ell)$라 하면 [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)에 의해
$$
\begin{aligned}
C'(x) &= -\frac{k\pi}{\ell}\sin\frac{k\pi x}{\ell}, \\
C''(x) &= -\rho(k)C(x)
\end{aligned}
$$
이다. $w_i(x, t) = C(x)\eta_i(t)$이므로 (가)가 성립하고, $G$에서 $\partial_1w_i = C'(x)\eta_i(t)$, $\partial_1\partial_1w_i = -\rho(k)w_i$, $\partial_2w_i = C(x)\eta_i'(t)$는 모두 연속이다. 또
$$
\begin{aligned}
\partial_2w_i &= C(x)\bigl(J\eta(t) - \rho(k)D\eta(t)\bigr)_i \\
&= (Jw)_i + d_i\,\partial_1\partial_1w_i
\end{aligned}
$$
이므로 (나)가 성립한다. $\sin 0 = \sin k\pi = 0$이므로 $C'(0) = C'(\ell) = 0$이고 (다)가 성립한다.

(ii) 튜링 불안정성의 판정의 (1)의 (iii)에 의해 양수인 고윳값 $\lambda$가 있다. $v$가 그 고유벡터이면 [[eigenvalue-method|고윳값 방법]]의 (1)에 의해 $\exp(tJ_{\rho(k)})v = \exp(\lambda t)v$이다. $\cos 0 = 1$이므로 $\lVert w(0, t) \rVert = \exp(\lambda t)\lVert v \rVert$이고 이것은 한없이 커진다. 고유벡터의 $0$이 아닌 상수배도 고유벡터이므로 $v$를 얼마든지 작게 잡을 수 있다.

(iii) 튜링 불안정성의 판정의 (1)의 (i)에 의해 $J_{\rho(k)}$의 근의 실수부가 모두 음수이므로, [[stability-of-linear-systems|선형 연립 방정식의 점근 안정]]의 (2)에서 $\lVert \exp(tJ_{\rho(k)})v \rVert \le C\exp(-\kappa t)\lVert v \rVert$인 양수 $\kappa$와 $0$ 이상인 $C$를 얻고, $C$는 양수로 키워도 된다. 코사인의 절댓값은 $1$ 이하이다. $k = 0$이면 $\rho(0) = 0$이고 $\det J_0 = \det J > 0$이다.

(iv) 튜링 불안정성의 판정의 (1)의 (ii)에 의해 $J_{\rho(k)}$의 고윳값은 $0$과 음수 $\tau$이다. 각각에 속하는 고유벡터 $v_0$, $v_1$은 서로 다른 고윳값의 것이므로 $\mathbb{R}^2$의 기저이다. 고윳값 방법의 (1)에 의해 $v = \alpha v_0 + \beta v_1$이면 $\exp(tJ_{\rho(k)})v = \alpha v_0 + \beta\exp(\tau t)v_1$이다. $0 \le t$에서 이것은 유계이고, $v = v_0$이면 $t$에 관계없다.

(v) 튜링 불안정성이 없으면 튜링 불안정성의 판정의 (1)과 (2)에 의해 $\det J_\rho < 0$인 $\rho \ge 0$이 없다. 튜링 불안정성이 있으면 그 (2)의 (i)에 의해 $\det J_{\rho(k)} < 0$인 것은 정확히 $\rho_- < (k\pi/\ell)^2 < \rho_+$일 때이다. $0 < \rho_-$이므로 이때 $k \ge 1$이고, 제곱근을 취해 고치면 진술의 부등식이다. $\ell \le \pi/\sqrt{\rho_+}$이면 모든 자연수 $k$에서 $\ell \le k\pi/\sqrt{\rho_+}$이므로 그런 $k$가 없다. $\ell > \pi/(\sqrt{\rho_+} - \sqrt{\rho_-})$라 하고 $\alpha = \ell\sqrt{\rho_-}/\pi$, $\beta = \ell\sqrt{\rho_+}/\pi$라 하면 $0 < \alpha$이고 $\alpha + 1 < \beta$이다. [[archimedean-property|아르키메데스 성질]]의 (4)에 의해 $k - 1 \le \alpha < k$인 자연수 $k$가 있고, $\alpha < k \le \alpha + 1 < \beta$이다. 이 $k$에서 부등식이 성립한다.

**(2)** 대칭 무게가 정하는 두 사상의 (2), (3)에 의해 $\mathrm{L}_b$는 자기수반이고, $b$의 값이 $0$ 이상이므로 모든 $g \in \mathbb{R}^n$에서 $\langle \mathrm{L}_bg, g \rangle \ge 0$이다. 따라서 고윳값은 모두 $0$ 이상이다. 모든 값이 $1$인 벡터는 $\mathrm{L}_b$로 $0$이 되므로 $0$이 고윳값이고, $\theta_1 = 0$이다.

$U_n$은 $z$를 $z^{(i)}$로 보내는 연속함수들에 의한 $U$의 역상 $n$개의 교집합이므로 열린집합이다. $F$의 성분은 $f$의 성분에 좌표를 넣은 것과 일차식의 합이므로 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]에 의해 $F$는 연속미분가능하고, [[continuously-differentiable-maps-are-locally-lipschitz|연속미분가능한 사상은 상태 변수에 대하여 국소 립시츠]]의 (4)에 의해 가정을 만족한다.

(i) 모든 칸이 같은 점에서는 $F$의 둘째 항이 $0$이므로 $F(\hat{p})^{(i)} = f(p)$이다. 그러므로 모든 칸이 $\varphi(t)$인 곡선의 도함수의 각 칸은 $f(\varphi(t))$이고, 이것은 그 곡선의 점에서의 $F$의 칸이다. $p = q$로 두면 $F(\hat{q}) = 0$이다.

(ii) $h \in \mathbb{R}^{2n}$이면 $F$의 식을 미분하여
$$
\begin{aligned}
(Ah)^{(i)} &= Jh^{(i)} \\
&\quad - D\sum_{j=1}^{n} b(i, j)\bigl(h^{(i)} - h^{(j)}\bigr)
\end{aligned}
$$
이다. $g \in \mathbb{R}^n$과 $a \in \mathbb{R}^2$에 대하여 $i$번째 칸이 $g_ia$인 $\mathbb{R}^{2n}$의 벡터를 $[g, a]$로 쓰자. $\mathrm{L}_bg = \theta g$이면 둘째 항의 합은 $(\mathrm{L}_bg)_ia = \theta g_ia$이므로
$$
A[g, a] = [g, Ja - \theta Da] = [g, J_\theta a]
$$
이다.

[[spectral-theorem|스펙트럼 정리]]로 $\mathrm{L}_bu_j = \theta_ju_j$인 $\mathbb{R}^n$의 정규직교 기저 $u_1, \dots, u_n$을 잡고, $\mathbb{R}^2$의 표준기저를 $e_1$, $e_2$라 하자. $\langle [g, a], [g', a'] \rangle = \langle g, g' \rangle\langle a, a' \rangle$이므로
$$
\begin{aligned}
\mathcal{B} = {}&[u_1, e_1], [u_1, e_2], \\
&\dots, [u_n, e_1], [u_n, e_2]
\end{aligned}
$$
는 $\mathbb{R}^{2n}$의 정규직교 기저이다. 위의 식에 의해 $\mathcal{B}$에 관한 $A$의 행렬은 대각선에 $J_{\theta_1}, \dots, J_{\theta_n}$이 차례로 놓인 블록 대각행렬이다. 이 행렬은 $A$와 닮았으므로 [[eigenvalue-iff-root|고윳값과 특성다항식의 근]]의 (4)와 [[block-triangular-determinant|블록 삼각행렬의 행렬식]]의 (5)를 되풀이해 쓰면, 모든 실수 $s$에서
$$
p_A(s) = p_{J_{\theta_1}}(s) \cdots p_{J_{\theta_n}}(s)
$$
이다. 계수로 만든 복소 다항함수 $P_A$와 $P_{J_{\theta_1}} \cdots P_{J_{\theta_n}}$은 [[complex-roots-of-characteristic-polynomial|특성다항식의 복소수 근]]의 (1)에 의해 모든 실수에서 값이 같다. 둘의 차는 복소 다항함수이고, 영함수가 아니면 [[growth-of-complex-polynomial|복소 다항함수의 증가와 계수의 유일성]]의 (1)에 의해 절댓값이 큰 실수에서 $0$이 아니거나 $0$이 아닌 상수이므로, 둘은 같은 함수이다. 복소수의 곱이 $0$인 것은 정확히 $0$인 인수가 있을 때이므로 진술을 얻는다.

(iii) $\det J_{\theta_j} < 0$이면 튜링 불안정성의 판정의 (1)의 (iii)에 의해 $J_{\theta_j}$에 양수인 고윳값이 있고, (ii)에 의해 그것은 $A$의 특성다항식의 근이다. [[instability-by-linearization|선형화에 의한 불안정 판정]]의 (1)에 의해 $\hat{q}$는 불안정이다. 뒤 문장은 튜링 불안정성의 판정의 (1)과 (2)의 (i)이다.

(iv) 모든 $j$에서 $0 < \det J_{\theta_j}$이면 튜링 불안정성의 판정의 (1)의 (i)과 (ii)에 의해 $A$의 특성다항식의 복소수 근의 실수부는 모두 음수이고, 선형화에 의한 점근 안정 판정의 (1)에 의해 $\hat{q}$는 점근 안정이다. 뒤 문장은 (iii)에서와 같다.
:::

## 예시와 반례

:::example[반응망에서 나온 예]
반응 $0 \to X_1$, $X_1 \to 0$, $0 \to X_2$, $2X_1 + X_2 \to 3X_1$의 비율상수를 차례로 $1/5$, $1$, $4/5$, $1$이라 합시다. 계산하기 좋게 고른 수입니다. 질량작용 방정식은 슈나켄베르크 방정식이라 불리는 꼴이고
$$
\begin{aligned}
f_1(x) &= \tfrac{1}{5} - x_1 + x_1^2x_2, \\
f_2(x) &= \tfrac{4}{5} - x_1^2x_2
\end{aligned}
$$
입니다. $q = (1, 4/5)$가 평형점이고
$$
J = \begin{pmatrix} 3/5 & 1 \\ -8/5 & -1 \end{pmatrix}
$$
이므로 $\operatorname{tr} J = -2/5$, $\det J = 1$입니다.

$D = \operatorname{diag}(1, 20)$이면 $\sigma = 12 - 1 = 11$이고 $2\sqrt{20} < 9$이므로 튜링 불안정성이 있습니다. $\rho_\pm = (11 \pm \sqrt{41})/40$이고, 어림하면 $0.115$와 $0.435$입니다.

$\ell = 2\pi$이면 $\rho(1) = 1/4$이 이 사이에 들고 $\det J_{1/4} = -1/2$입니다. 그러므로 선형화된 방정식에 $\cos(x/2)$의 모양으로 한없이 커지는 해가 있습니다. $\ell = 4$이면 $\rho(1) = \pi^2/16 > 0.6$이 이미 $\rho_+$보다 크므로 그런 해가 없습니다.
:::

:::example[두 칸]
앞의 $f$와 $D$를 쓰고, 칸이 둘이며 $b(1, 2) = b(2, 1) = \beta$라 합시다. $\mathrm{L}_b$의 고윳값은 $0$과 $2\beta$이고 고유벡터는 $(1, 1)$과 $(1, -1)$입니다. 따라서 $\hat{q}$는 $\rho_- < 2\beta < \rho_+$이면 불안정이고, $2\beta < \rho_-$이거나 $2\beta > \rho_+$이면 점근 안정입니다.

$\beta = 1/8$이면 $2\beta = 1/4$이므로 불안정입니다. $\beta = 1/40$이거나 $\beta = 1/2$이면 점근 안정입니다. 두 칸을 더 약하게 이어도, 더 세게 이어도 고른 상태가 안정해집니다.

$\beta = 1/8$일 때 두 칸을 $(1.01, 0.8)$과 $(0.99, 0.8)$에서 시작해 프로그램으로 계산하면, 해는 $(1.358, 0.677)$과 $(0.642, 0.855)$ 가까이로 갑니다. 이것은 수치 계산에서 본 것이고 위의 정리가 말하는 내용은 아닙니다.
:::

:::counterexample[고른 상태에서 출발하면 불안정이 보이지 않는다]
$\hat{q}$가 불안정이어도 모든 가까운 점에서 출발한 해가 멀어지는 것은 아닙니다. $q$는 $x' = f(x)$의 점근 안정인 평형점이므로, (2)의 (i)에 의해 $q$에 충분히 가까운 $p$에 대하여 $\hat{p}$에서 출발한 해는 $\hat{q}$로 수렴합니다. 칸마다 조금씩 다르게 시작해야 불안정이 드러날 수 있습니다.
:::

:::counterexample[튜링 불안정성이 있어도 안정일 수 있다]
튜링 불안정성은 어떤 $\rho$에서 $J_\rho$가 안정을 잃는다는 말이고, 그 $\rho$가 실제로 쓰이는지는 구간이나 칸의 모양이 정합니다. 칸이 하나이면 $\theta_1 = 0$뿐이므로 $\hat{q}$는 언제나 점근 안정입니다. 칸이 여럿이어도 $b$의 값이 모두 $0$이면 $\theta_j$가 모두 $0$이어서 마찬가지입니다.
:::

## 확인 질문

:::check[(1)의 해를 두 개 더하면 다시 노이만 문제의 해인가?]
그렇습니다. (가), (나), (다)가 모두 선형인 조건입니다. 그래서 여러 $k$의 코사인 꼴 해를 유한 개 더한 것도 해입니다. 이 가운데 $\det J_{\rho(k)} < 0$인 $k$의 항이 커집니다. 모든 해가 이런 유한 합이라는 말은 아닙니다.
:::

:::check[어떤 $j$에서 $\theta_j = \rho_+$이고 $\det J_{\theta_i} < 0$인 $i$가 없으면 (2)는 무엇을 말하는가?]
아무것도 말하지 않습니다. 이때 $A$의 특성다항식은 $0$을 근으로 갖고 다른 근의 실수부는 $0$ 이하입니다. 선형화만으로는 $\hat{q}$가 안정인지 정할 수 없는 경우입니다.
:::
