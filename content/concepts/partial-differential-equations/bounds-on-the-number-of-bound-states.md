---
title: 묶인 상태의 수의 어림
title_en: Bounds on the Number of Bound States
aliases: [바르그만 부등식, 묶인 상태의 개수, 바르그만의 어림, Bargmann bound, number of bound states]
kind: theorem
field: partial-differential-equations
msc: ["34L15", "81Q10", "34C10"]
level: grad
summary: 1차원 퍼텐셜이 묶는 상태의 수를 퍼텐셜의 적분으로 위에서 누른다. 에너지가 0 인 방정식의 해의 영점을 세면 음수인 방향의 수가 나오고, 영점의 수는 x 를 곱한 퍼텐셜의 적분을 넘지 못한다. 퍼텐셜의 적분이 음수이면 묶인 상태가 적어도 하나 있다는 것도 보인다.
requires: [bound-states-by-the-birman-schwinger-method, finite-square-well, piecewise-c1-function, complex-l2-and-sobolev-spaces, sobolev-space-h1-zero, sobolev-spaces-on-rn-by-fourier, logarithmic-cutoffs-at-a-point, linear-equation-of-order-n, smooth-bump-functions]
proof: full
sources:
  - ref: laugesen-spectral-theory-pde
    loc: "Chapter 16 (pp.93–100)"
    checked: original
    note: "출처는 퍼텐셜 −2 sech² 의 묶인 상태가 하나라는 것을 보인다. 예시 '종 모양의 우물'에서 같은 모양의 퍼텐셜에 (3)의 어림을 쓴다. 출처의 방정식에는 ½ 이 없다. (1)–(6)의 진술과 증명은 이 출처를 따르지 않고 이 사이트에서 썼다. 내용은 널리 알려진 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$V : \mathbb{R} \to \mathbb{R}$는 유계이고 모든 유계 닫힌구간에서 [[piecewise-c1-function|조각마다 연속]]이며, $|x| \to \infty$이면 $V(x) \to 0$이라 하자. $V_-(x) = \max(-V(x), 0)$으로 쓰고
$$
\int_{\mathbb{R}}|x|V_-(x)\,dx < \infty
$$
라 하자. $N(V)$는 $V$의 음의 [[bound-states-by-the-birman-schwinger-method|고윳값]]을 중복도까지 센 수이다.

$\varphi : [0, \infty) \to \mathbb{R}$는 $\varphi(0) = 0$, $\varphi'(0) = 1$이고, 연속미분가능하며, $V_-$가 연속인 모든 점에서 $\varphi'' = -2V_-\varphi$인 하나뿐인 함수이다. $\varphi$가 $(0, \infty)$에서 갖는 영점의 수를 $m$이라 하자.

다음이 성립한다.

1. (**영점을 세기**) $m$이 유한하다고 하자. $G$가 [[complex-l2-and-sobolev-spaces|𝐇¹₀((0, ∞); ℂ)]]의 부분공간이고 $0$이 아닌 모든 $u \in G$에서
   $$
   \tfrac12\lVert \mathsf{D}u \rVert^2 + \langle u, Vu \rangle < 0
   $$
   이면 $\dim G \le m$이다.
2. (**바르그만 부등식**) $m$은 유한하고
   $$
   m \le 2\int_0^\infty xV_-(x)\,dx
   $$
   이다. $m \ge 1$이면 부등호는 순부등호이다.
3. (**온 직선**) $N(V)$는 유한하고
   $$
   N(V) \le 1 + 2\int_{\mathbb{R}}|x|V_-(x)\,dx
   $$
   이다.
4. (**반직선**) $v(0) = 0$이고 $\int_0^\infty|v|^2 < \infty$이며, $(0, \infty)$의 $V$가 연속인 모든 점에서 $-\frac12v'' + Vv = Ev$인 연속미분가능한 $v : [0, \infty) \to \mathbb{C}$, $v \ne 0$이 있는 음수 $E$의 개수는 $m$ 이하이고, 따라서 $2\int_0^\infty xV_-(x)\,dx$ 이하이다.
5. (**적어도 하나**) $\int_{\mathbb{R}}|V| < \infty$이고 $\int_{\mathbb{R}}V < 0$이면 $N(V) \ge 1$이다.
6. (네모 우물에서 견주기) $|x| < a$에서 $V = -V_0 < 0$이고 그 밖에서 $0$이면, (3)의 오른쪽은 $1 + 2V_0a^2$이고 $N(V)$는 $\dfrac{2a\sqrt{2V_0}}{\pi}$ 이상인 가장 작은 정수이다.
:::

:::english
Let $V : \mathbb{R} \to \mathbb{R}$ be bounded, piecewise continuous on bounded closed intervals, with $V(x) \to 0$ as $|x| \to \infty$; let $V_- = \max(-V, 0)$ and assume $\int_{\mathbb{R}}|x|V_-(x)\,dx < \infty$. $N(V)$ is the number of negative eigenvalues with multiplicity. Let $\varphi$ be the solution on $[0, \infty)$ of $\varphi'' = -2V_-\varphi$ with $\varphi(0) = 0$, $\varphi'(0) = 1$, and $m$ the number of its zeros in $(0, \infty)$.

1. (**Counting zeros**) If $m$ is finite, a subspace $G$ of $\mathbf{H}^1_0((0, \infty); \mathbb{C})$ on which $\frac12\lVert \mathsf{D}u \rVert^2 + \langle u, Vu \rangle < 0$ for $u \ne 0$ has dimension at most $m$.
2. (**Bargmann bound**) $m$ is finite and $m \le 2\int_0^\infty xV_-(x)\,dx$, strictly if $m \ge 1$.
3. (**Whole line**) $N(V)$ is finite and $N(V) \le 1 + 2\int_{\mathbb{R}}|x|V_-(x)\,dx$.
4. (**Half-line**) The number of negative $E$ for which $-\frac12v'' + Vv = Ev$ on $(0, \infty)$, $v(0) = 0$, has a nonzero square-integrable solution is at most $m$, hence at most $2\int_0^\infty xV_-(x)\,dx$.
5. (**At least one**) If $\int_{\mathbb{R}}|V| < \infty$ and $\int_{\mathbb{R}}V < 0$, then $N(V) \ge 1$.
6. (Square well) If $V = -V_0 < 0$ for $|x| < a$ and $0$ elsewhere, the right side of (3) is $1 + 2V_0a^2$, and $N(V)$ is the least integer that is at least $2a\sqrt{2V_0}/\pi$.
:::

## 직관

원점에서 기울기 $1$로 쏘아 올린 공을 생각합시다. 퍼텐셜이 없으면 공은 곧게 올라가기만 합니다. 끌어당기는 퍼텐셜은 공의 길을 아래로 휘게 합니다. 충분히 휘면 길이 다시 $0$에 닿습니다. 반직선에서 묶인 상태의 수는 이 길이 $0$에 닿는 횟수를 넘지 못합니다. 낮은 에너지의 상태일수록 더 많이 휘는데, 에너지가 $0$인 길이 이미 한계를 보여 주기 때문입니다.

한 번 닿으려면 얼마나 세게 끌어야 할까요? 멀리 있는 공일수록 높이 올라가 있어 더 세게 끌립니다. 그래서 퍼텐셜에 거리 $x$를 곱한 것이 모여야 합니다. $2\int xV_-$가 $1$을 넘지 못하면 한 번도 닿지 못합니다.

온 직선에서는 상태가 하나 더 있을 수 있습니다. 원점에서 $0$이라는 조건을 빼면 함수가 움직일 방향이 하나 늘어나기 때문입니다. (3)의 $1$이 그것이고, 얕은 우물도 상태를 하나 묶으므로 이 $1$은 없앨 수 없습니다.

## 증명

:::idea
$u$가 $\varphi$의 영점에서 모두 $0$이면 $u = \varphi w$로 나눌 수 있고, 그러면 에너지가 $\frac12\int\varphi^2|w'|^2 \ge 0$이 된다. 영점에서 $0$이라는 조건은 $m$개뿐이다.
:::

:::hint
$\varphi$의 이웃한 두 영점 사이에서 $\varphi > 0$이면 $\varphi$는 아래로 휘므로 접선 아래에 있다.
:::

:::proof
**준비.** $W = V_-$로 쓴다. $W$는 유계이고 $\int|x|W < \infty$이므로 $\int W < \infty$이다. $\varphi$는 조각마다 [[linear-equation-of-order-n|n계 선형 방정식의 존재와 유일성]]의 (3)의 (i)을 써서 이어 붙이면 하나로 정해진다. 어떤 점에서 $\varphi = \varphi' = 0$이면 $\varphi$는 영함수가 되므로, 영점에서는 $\varphi' \ne 0$이다. 따라서 영점은 고립되어 있고 유계 구간에는 유한 개뿐이다.

**2의 증명.** $\alpha < \beta$가 $\{0\}$과 $(0, \infty)$의 영점을 합친 집합에서 이웃한 두 점이라 하자. $(\alpha, \beta)$에서 $\varphi$는 부호가 일정하다. 필요하면 $-\varphi$를 보아 $\varphi > 0$이라 하자. 그러면 $\varphi'(\alpha) > 0$, $\varphi'(\beta) < 0$이고, 유한 개의 점을 빼고 $\varphi'' = -2W\varphi \le 0$이므로 $\varphi'$은 단조감소한다. 따라서 $\alpha \le x \le \beta$에서 $\varphi(x) \le \varphi'(\alpha)(x - \alpha) \le \varphi'(\alpha)x$이고
$$
\begin{aligned}
\varphi'(\alpha) &< \varphi'(\alpha) - \varphi'(\beta) \\
&= 2\int_\alpha^\beta W\varphi \\
&\le 2\varphi'(\alpha)\int_\alpha^\beta xW(x)\,dx
\end{aligned}
$$
이다. $\varphi'(\alpha)$로 나누면 $1 < 2\int_\alpha^\beta xW$이다. $(0, \infty)$의 처음 $j$개의 영점에 대하여 더하면 $j < 2\int_0^\infty xW$이다. 따라서 영점은 유한 개이고, $m \ge 1$이면 $m < 2\int_0^\infty xW$이다.

**핵심.** $\Omega$가 $(0, \infty)$이거나 $\mathbb{R} - \{0\}$이라 하자. 유한집합 $Z \subseteq \Omega$를, $\Omega = (0, \infty)$이면 $\varphi$의 영점 전체로 잡고, $\Omega = \mathbb{R} - \{0\}$이면 오른쪽에서는 $\varphi$의 영점 전체, 왼쪽에서는 $W(-x)$로 만든 같은 함수 $\varphi_\leftarrow$에 대하여 $\varphi_\leftarrow(-x)$의 영점 전체로 잡는다. $G$가 $\mathbf{H}^1_0(\Omega; \mathbb{C})$의 부분공간이고 $0$이 아닌 모든 $u \in G$에서
$$
Q(u) = \tfrac12\lVert \mathsf{D}u \rVert^2 - \langle u, Wu \rangle < 0
$$
이면 $\dim G$는 $Z$의 원소의 개수 이하임을 보이자.

아니라면 $G$의 차원이 $Z$의 원소의 개수보다 하나 큰 유한한 수 $d$라고 해도 된다. 기저 $u_1, \dots, u_d$를 잡으면 $|c_1|^2 + \dots + |c_d|^2 = 1$인 $c \in \mathbb{C}^d$에서 $Q(\sum c_ju_j)$는 연속이고 음수이므로 어떤 $-\varepsilon < 0$ 이하이다. $Q$는 $\mathbf{H}^1$에서 연속이고 $J_\Omega C_c^\infty(\Omega; \mathbb{C})$는 $\mathbf{H}^1_0(\Omega; \mathbb{C})$에서 조밀하므로([[complex-l2-and-sobolev-spaces|복소수값 𝐋² 과 소볼레프 공간]]의 (5)의 (ii)), $u_j$에 충분히 가까운 $J_\Omega f_j$, $f_j \in C_c^\infty(\Omega; \mathbb{C})$를 잡으면 이런 모든 $c$에서 $Q(J_\Omega\sum c_jf_j) < 0$이다. $f = \sum c_jf_j$가 $Z$의 모든 점에서 $0$이라는 것은 $c$에 대한 $d - 1$개의 일차방정식이므로 $c \ne 0$인 해가 있다. 그 $f$에서 $Q(J_\Omega f) < 0$이다.

그런데 $Q(J_\Omega f) \ge 0$이다. 왼쪽 반직선에서는 $x$를 $-x$로 바꾸면 되므로 오른쪽만 보자. $0$과 $\varphi$의 영점들로 $(0, \infty)$를 나눈 구간 하나에서 $w = f/\varphi$라 하자. $f' = \varphi'w + \varphi w'$이고 $\varphi'' = -2W\varphi$이므로 $W$가 연속인 점에서
$$
\begin{aligned}
&|f'|^2 - 2W|f|^2 \\
&\ = \varphi'^2|w|^2 + \varphi\varphi'(|w|^2)' \\
&\quad + \varphi^2|w'|^2 + \varphi\varphi''|w|^2 \\
&\ = (\varphi\varphi'|w|^2)' + \varphi^2|w'|^2
\end{aligned}
$$
이다. $\varphi\varphi'|w|^2 = \frac{\varphi'|f|^2}{\varphi}$은 구간의 끝에서 $0$으로 간다. 영점 $z$에서는 $f(z) = 0$이므로 $|f|^2$은 $(x - z)^2$의 상수배로 눌리고 $\varphi$는 $\varphi'(z)(x - z)$와 비슷하며 $\varphi'(z) \ne 0$이기 때문이고, $0$의 둘레와 멀리에서는 $f = 0$이기 때문이다. 구간마다 적분하여 더하면
$$
\int_0^\infty\bigl(\tfrac12|f'|^2 - W|f|^2\bigr) \ge 0
$$
이다. 이것은 $Q(J_\Omega f) < 0$에 어긋난다.

**1의 증명.** $V \ge -W$이므로 $\langle u, Vu \rangle \ge -\langle u, Wu \rangle$이고, (1)의 $G$는 핵심의 가정을 $\Omega = (0, \infty)$에서 만족한다.

**원점에서 0인 함수.** $u \in \mathbf{H}^1(\mathbb{R}; \mathbb{C})$의 [[sobolev-spaces-on-rn-by-fourier|연속함수]] $f_u$가 $f_u(0) = 0$을 만족하면, $u$는 $\mathbb{R} - \{0\}$에서 콤팩트 집합 밖에서 $0$인 매끄러운 함수들이 주는 원소로 $\mathbf{H}^1$의 노름으로 얼마든지 가깝게 어림된다. 곧 $u$의 $\mathbb{R} - \{0\}$으로의 제한은 $\mathbf{H}^1_0(\mathbb{R} - \{0\}; \mathbb{C})$의 원소이다. 실제로 $[-1, 1]$에서 $1$이고 $(-2, 2)$ 밖에서 $0$인 [[smooth-bump-functions|범프 함수]] $\chi$에 대하여 $\mathsf{M}_{\chi(\cdot/r)}u$는 $r \to \infty$일 때 $\mathbf{H}^1$에서 $u$로 가고, $(-3r, 3r)$로 제한하면 [[sobolev-space-h1-zero|𝐇¹₀]]의 원소이며 $0$에서의 값이 $0$이다. 실수부와 허수부에 [[logarithmic-cutoffs-at-a-point|한 점을 지우는 잘라내기]]의 (4)를 쓴다.

**3의 증명.** $F$가 $\mathbf{H}^1(\mathbb{R}; \mathbb{C})$의 유한차원 부분공간이고 $0$ 말고는 $\frac12\lVert \mathsf{D}u \rVert^2 + \langle u, Vu \rangle < 0$이라 하자. $F_0 = \{u \in F : f_u(0) = 0\}$의 차원은 $\dim F - 1$ 이상이다. $F_0$을 $\mathbb{R} - \{0\}$으로 제한한 것에 핵심을 쓰면, 왼쪽의 영점의 수를 $m_\leftarrow$라 할 때 $\dim F_0 \le m + m_\leftarrow$이다. (2)를 양쪽에 쓰면 $\dim F \le 1 + 2\int_{\mathbb{R}}|x|W$이다. [[bound-states-by-the-birman-schwinger-method|비르만–슈윙거 방법으로 음의 고윳값 세기]]의 (3)에 의해 $N(V)$는 이런 $\dim F$의 상한이다.

**4의 증명.** $E_1, \dots, E_d$가 그런 서로 다른 음수이고 $v_1, \dots, v_d$가 그 해라 하자. $x \ne 0$에서 $\widetilde{V}(x) = V(|x|)$로 두고, $v_j$를 $v_j(-x) = -v_j(x)$로 늘인 것을 $\widetilde{v}_j$라 하자. $v_j(0) = 0$이므로 $\widetilde{v}_j$는 연속미분가능하고 $\widetilde{V}$의 방정식의 해이며 제곱해서 적분할 수 있다. 비르만–슈윙거 방법으로 음의 고윳값 세기의 (7)에 의해 $J\widetilde{v}_j$는 $\widetilde{V}$의 고윳값 $E_j$의 묶인 상태이다. 서로 다른 고윳값의 묶인 상태는 직교하므로, 그 생성의 $0$이 아닌 원소 $u = \sum c_jJ\widetilde{v}_j$에서 $\frac12\lVert \mathsf{D}u \rVert^2 + \langle u, \widetilde{V}u \rangle = \sum E_j|c_j|^2\lVert J\widetilde{v}_j \rVert^2 < 0$이다. $u$는 홀함수가 주는 원소이므로 $(0, \infty)$로 제한한 $u$에서 같은 식의 값은 이것의 절반이고, $f_u(0) = 0$이므로 제한은 $\mathbf{H}^1_0((0, \infty); \mathbb{C})$의 원소이다. 제한은 단사이므로 (1)에 의해 $d \le m$이다. 이제 (2)를 쓴다.

**5의 증명.** $\varepsilon > 0$에 대하여 $u = J(e^{-\varepsilon|x|})$라 하면 $\frac12\lVert \mathsf{D}u \rVert^2 = \frac\varepsilon2$이고
$$
\begin{aligned}
&\tfrac12\lVert \mathsf{D}u \rVert^2 + \langle u, Vu \rangle \\
&\quad = \frac\varepsilon2 + \int_{\mathbb{R}}V(x)e^{-2\varepsilon|x|}\,dx
\end{aligned}
$$
이다. $r > 0$이면 $\bigl|\int V(1 - e^{-2\varepsilon|x|})\bigr| \le (1 - e^{-2\varepsilon r})\int|V| + \int_{|x| > r}|V|$이므로, $r$를 먼저 크게 잡고 $\varepsilon$을 작게 하면 오른쪽 적분은 $\int V < 0$에 가깝다. 따라서 $\varepsilon$이 작으면 전체가 음수이고, 비르만–슈윙거 방법으로 음의 고윳값 세기의 (3)에 의해 $N(V) \ge 1$이다.

**6의 증명.** $\int_{-a}^a|x|V_0\,dx = V_0a^2$이다. 비르만–슈윙거 방법으로 음의 고윳값 세기의 (7)에 의해 음의 고윳값은 [[finite-square-well|깊이가 유한한 우물]]의 묶인 상태의 에너지와 같고 중복도는 $1$이다. 그 항목의 (2)가 개수를 준다.
:::

## 예시와 반례

:::example[네모 우물에서 어림이 얼마나 좋은가]
$a = 1$이라 합시다. $V_0 = 0.1$이면 위쪽 어림은 $1.2$이므로 묶인 상태는 많아야 하나이고, 실제로 하나입니다. $V_0 = 8$이면 어림은 $17$이지만 실제는 $3$입니다. $V_0$이 커지면 실제 개수는 $\sqrt{V_0}$의 크기로 늘고 어림은 $V_0$의 크기로 늡니다. 이 부등식은 얕은 퍼텐셜에 알맞은 도구입니다.
:::

:::example[종 모양의 우물]
$V(x) = -c(\cosh x)^{-2}$이면 $\int|x|V_- = 2c\ln 2$이므로 $N(V) \le 1 + 4c\ln 2$입니다. 차분으로 세어 보면 $c = 1, 5, 20$에서 $1, 3, 6$개이고, 어림은 약 $3.77$, $14.9$, $56.5$입니다.
:::

:::example[바르그만 부등식의 상수]
(2)의 상수 $2$는 더 작게 할 수 없습니다. $M > \frac12$이고 $1 \le x \le 1 + h$에서 $V = -\frac Mh$, 그 밖에서 $0$이라 합시다. $h \to 0$이면 그 구간에서 $\varphi$는 $1$에 가깝고, 구간을 지난 뒤의 기울기는 $1 - 2M < 0$에 가까우므로 $\varphi$는 영점을 가집니다. 이때 $\int_0^\infty xV_- = M(1 + \frac h2)$이고, $M$을 $\frac12$에, $h$를 $0$에 가깝게 잡으면 이 수는 $\frac12$에 얼마든지 가깝습니다.
:::

:::counterexample[적분이 음수가 아니어도 묶을 수 있다]
(5)의 조건은 충분조건일 뿐입니다. $|x| < 1$에서 $V = -8$이고 $1 \le |x| \le 101$에서 $V = 1$, 그 밖에서 $0$이면 $\int V = -16 + 200 > 0$입니다. 그러나 $|x| \le 1$에서 $\cos\frac{\pi x}{2}$이고 그 밖에서 $0$인 함수를 넣으면 에너지가 $\frac{\pi^2}{8} - 8 < 0$이므로 묶인 상태가 있습니다.
:::

## 확인 질문

:::check[끌어당기는 부분이 없으면 (1)–(3)은 무엇을 말합니까?]
$V_- = 0$이면 $\varphi(x) = x$이고 $m = 0$입니다. (3)은 $N(V) \le 1$이라고만 말하지만, 이 경우 $V \ge 0$이므로 실제로는 $N(V) = 0$입니다.
:::

:::check[퍼텐셜을 오른쪽으로 옮기면 (3)의 오른쪽은 바뀝니까?]
바뀝니다. $N(V)$는 옮겨도 그대로이지만 $\int|x|V_-$는 원점을 어디에 두느냐에 따라 다릅니다. 그래서 $1 + 2\int|x - c|V_-(x)\,dx$가 가장 작아지는 $c$를 원점으로 고르는 것이 가장 좋습니다.
:::
