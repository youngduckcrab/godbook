---
title: 푸앵카레–프리드릭스 부등식
title_en: Poincaré–Friedrichs Inequality
aliases: [푸앵카레 부등식, 프리드릭스 부등식, Poincaré inequality, Friedrichs inequality]
kind: theorem
field: partial-differential-equations
msc: ["46E35", "26D10", "35P15"]
level: undergrad
summary: "너비가 d 인 띠에 드는 열린집합에서, 경계에서 0 인 원소의 𝐋² 노름은 띠를 가로지르는 방향의 약한 도함수의 노름의 d/π 배를 넘지 않는다. 상자에서는 사인 함수의 곱이 등호를 준다. 그래서 유계 열린집합의 𝐇¹₀ 에서는 약한 기울기의 내적만으로 같은 위상의 힐베르트 공간이 된다."
requires: [open-set-in-metric-space, l2-space-of-an-open-set, weak-derivative, sobolev-space-h1, sobolev-space-h1-zero, hilbert-space, inverse-cosine, derivatives-of-cosine-and-sine, square-integrable-functions-on-an-open-set, complete-metric-space, vanishing-boundary-values-criterion, change-of-variables-on-open-sets]
proof: full
sources:
  - ref: clason-finite-element-methods
    loc: "2.1 Function spaces, Theorem 2.6 과 그 앞뒤의 문단 (pp.17–18)"
    checked: original
    note: "출처는 유계 열린집합과 1 ≤ p < ∞ 에서 영역만으로 정해지는 상수가 있다는 꼴로 진술한다. 그래서 경계에서 0 인 함수의 공간에서는 도함수만의 노름이 전체 노름과 동치라고 적으며, 이것은 (3)에 해당한다. 경계의 일부에서만 0 이어도 부등식이 성립한다고도 적는다. 반례 '한쪽만 묶으면 상수가 달라진다'는 그 경우의 예이다."
  - ref: fernandez-real-ros-oton-elliptic-regularity
    loc: "1.1 Preliminaries: Sobolev and Hölder spaces, Theorem 1.6 (p.6)"
    checked: original
    note: "출처의 둘째 부등식은 유계 립시츠 영역에서 오른쪽에 경계 위의 적분을 더한 꼴이고, 증명은 적지 않는다. 경계에서 0 이면 (1)과 같은 모양이 된다."
  - ref: dionne-partial-differential-equations
    loc: "Imbedding 절의 In ℝⁿ 소절, Poincaré's Inequality (sobolev.tex:3580–3592), 뒤의 주의 (sobolev.tex:3594–3600)와 증명 (sobolev.tex:3602–3693)"
    checked: original
    note: "출처도 두 평행한 초평면 사이에 든 열린집합에서 진술하며 유계를 가정하지 않는다. 주의는 도함수만의 노름이 동치라는 것으로 (3)에 해당한다. 출처의 증명은 일계의 경우에 두 초평면 사이의 거리를 상수로 얻는다. 이 항목의 증명은 도함수에서 코탄젠트의 배수를 뺀 것의 제곱을 적분하는 방법이고, 그래서 상수 d/π 를 얻는다."
  - ref: laugesen-spectral-theory-pde
    loc: "Chapter 2, One dimension (p.15), Chapter 5, Dirichlet Laplacian (p.35)"
    checked: original
    note: "출처는 유계 영역의 H¹₀ 에서 좌표를 곱해 부분적분하는 방법으로 (1)과 같은 모양의 부등식을 증명한다. 상수는 영역의 점의 크기의 최댓값으로 정해지는 수이다. 길이가 L 인 구간의 가장 작은 디리클레 고윳값이 (π/L)² 이고 고유함수가 사인 함수라는 것은 (4)에서 n = 1 인 경우에 해당한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega$는 $\mathbb{R}^n$의 [[open-set-in-metric-space|열린집합]]이다. $J_\Omega$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $\mathsf{D}_j$는 [[weak-derivative|약한 도함수]], $\mathbf{H}^1(\Omega)$와 그 노름은 [[sobolev-space-h1|소볼레프 공간 𝐇¹(Ω)]], $\mathbf{H}^1_0(\Omega)$는 [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]의 것이고, $\lVert \mathsf{D}u \rVert^2 = \sum_{j=1}^{n} \lVert \mathsf{D}_ju \rVert^2$이다.

1. (띠에 드는 영역) $j \in \{1, \dots, n\}$이고 실수 $\alpha$와 $d > 0$이 있어 $\Omega$의 모든 점 $x$에서 $\alpha < x_j < \alpha + d$라 하자. 모든 $u \in \mathbf{H}^1_0(\Omega)$에서
   $$
   \lVert u \rVert \le \frac{d}{\pi}\lVert \mathsf{D}_ju \rVert
   $$
   이다. $\Omega$는 유계가 아니어도 된다.
2. (상자에 드는 영역) 모든 $j$에서 $\Omega$가 (1)의 가정을 너비 $d = \ell_j$로 만족하면, 모든 $u \in \mathbf{H}^1_0(\Omega)$에서
   $$
   \pi^2\Bigl(\sum_{j=1}^{n} \frac{1}{\ell_j^2}\Bigr)\lVert u \rVert^2 \le \lVert \mathsf{D}u \rVert^2
   $$
   이다.
3. (기울기의 내적) $\Omega$가 (1)의 가정을 어떤 $j$와 너비 $d$로 만족한다고 하자. 유계이면 그런 $d$가 있다. $u, v \in \mathbf{H}^1_0(\Omega)$에 대한
   $$
   \langle \mathsf{D}u, \mathsf{D}v \rangle = \sum_{j=1}^{n} \langle \mathsf{D}_ju, \mathsf{D}_jv \rangle
   $$
   는 $\mathbf{H}^1_0(\Omega)$의 내적이고, 모든 $u \in \mathbf{H}^1_0(\Omega)$에서
   $$
   \begin{aligned}
   \lVert \mathsf{D}u \rVert &\le \lVert u \rVert_{\mathbf{H}^1} \\
   &\le \Bigl(1 + \frac{d^2}{\pi^2}\Bigr)^{1/2}\lVert \mathsf{D}u \rVert
   \end{aligned}
   $$
   이다. 이 내적으로 $\mathbf{H}^1_0(\Omega)$는 가분인 [[hilbert-space|힐베르트 공간]]이다.
4. (등호) $\ell_1, \dots, \ell_n$이 양수이고 $\Omega = \{x : \text{모든 } j\text{에서 } 0 < x_j < \ell_j\}$일 때, $s(x) = \sin(\pi x_1/\ell_1)\cdots\sin(\pi x_n/\ell_n)$가 주는 원소 $J_\Omega s$는 $0$이 아닌 $\mathbf{H}^1_0(\Omega)$의 원소이고, 모든 $j$에서 $\lVert \mathsf{D}_jJ_\Omega s \rVert = \frac{\pi}{\ell_j}\lVert J_\Omega s \rVert$이다. 따라서 (1)과 (2)의 상수는 더 좋게 할 수 없다.
5. (가정을 뺄 수 없다)
   - (i) $\Omega$가 유계이고 공집합이 아니면, 모든 $u \in \mathbf{H}^1(\Omega)$에서 $\lVert u \rVert \le C\lVert \mathsf{D}u \rVert$인 실수 $C$는 없다.
   - (ii) 모든 $u \in \mathbf{H}^1_0(\mathbb{R}^n)$에서 $\lVert u \rVert \le C\lVert \mathsf{D}u \rVert$인 실수 $C$는 없다.
:::

:::english
Let $\Omega \subseteq \mathbb{R}^n$ be open and put $\lVert \mathsf{D}u \rVert^2 = \sum_{j=1}^{n} \lVert \mathsf{D}_ju \rVert^2$.

1. (Domains in a slab) Let $j \in \{1, \dots, n\}$ and suppose there are real $\alpha$ and $d > 0$ with $\alpha < x_j < \alpha + d$ for every $x \in \Omega$. For every $u \in \mathbf{H}^1_0(\Omega)$
   $$
   \lVert u \rVert \le \frac{d}{\pi}\lVert \mathsf{D}_ju \rVert.
   $$
   $\Omega$ need not be bounded.
2. (Domains in a box) If for every $j$ the set $\Omega$ satisfies the assumption of (1) with width $d = \ell_j$, then for every $u \in \mathbf{H}^1_0(\Omega)$
   $$
   \pi^2\Bigl(\sum_{j=1}^{n} \frac{1}{\ell_j^2}\Bigr)\lVert u \rVert^2 \le \lVert \mathsf{D}u \rVert^2.
   $$
3. (The gradient inner product) Let $\Omega$ satisfy the assumption of (1) for some $j$ and width $d$; if $\Omega$ is bounded there is such a $d$. For $u, v \in \mathbf{H}^1_0(\Omega)$
   $$
   \langle \mathsf{D}u, \mathsf{D}v \rangle = \sum_{j=1}^{n} \langle \mathsf{D}_ju, \mathsf{D}_jv \rangle
   $$
   is an inner product on $\mathbf{H}^1_0(\Omega)$, and for every $u \in \mathbf{H}^1_0(\Omega)$
   $$
   \begin{aligned}
   \lVert \mathsf{D}u \rVert &\le \lVert u \rVert_{\mathbf{H}^1} \\
   &\le \Bigl(1 + \frac{d^2}{\pi^2}\Bigr)^{1/2}\lVert \mathsf{D}u \rVert.
   \end{aligned}
   $$
   With this inner product $\mathbf{H}^1_0(\Omega)$ is a separable Hilbert space.
4. (Equality) Let $\ell_1, \dots, \ell_n > 0$ and $\Omega = \{x : 0 < x_j < \ell_j \text{ for every } j\}$. The element $J_\Omega s$ given by $s(x) = \sin(\pi x_1/\ell_1)\cdots\sin(\pi x_n/\ell_n)$ is a nonzero element of $\mathbf{H}^1_0(\Omega)$, and $\lVert \mathsf{D}_jJ_\Omega s \rVert = \frac{\pi}{\ell_j}\lVert J_\Omega s \rVert$ for every $j$. Hence the constants in (1) and (2) cannot be improved.
5. (The assumptions cannot be dropped)
   - (i) If $\Omega$ is bounded and nonempty, there is no real $C$ with $\lVert u \rVert \le C\lVert \mathsf{D}u \rVert$ for every $u \in \mathbf{H}^1(\Omega)$.
   - (ii) There is no real $C$ with $\lVert u \rVert \le C\lVert \mathsf{D}u \rVert$ for every $u \in \mathbf{H}^1_0(\mathbb{R}^n)$.
:::

## 직관

양 끝을 묶은 줄이 가운데에서 높이 솟으려면 어딘가에서는 가팔라야 합니다. 두 묶인 점 사이가 가까울수록 더 가팔라야 합니다. 부등식은 이것을 제곱의 적분으로 말한 것이고, 너비 $d$가 길이의 단위를 맞춥니다.

상수 $d/\pi$는 사인 곡선에서 나옵니다. 길이가 $d$인 구간의 양 끝에서 $0$인 함수 가운데 높이에 견주어 가장 완만한 것이 반 바퀴의 사인 곡선이고, 그때 기울기의 크기는 높이의 $\pi/d$배입니다. (4)가 이것을 확인합니다.

경계에서 $0$이라는 가정은 줄을 묶는 일입니다. 묶지 않으면 줄 전체를 들어 올릴 수 있고, 기울기는 $0$인 채로 높이만 커집니다. 묶은 자리가 끝없이 멀어질 수 있는 $\mathbb{R}^n$에서도 천천히 올라갔다가 천천히 내려오는 것을 막지 못합니다.

(3)은 앞으로 계속 쓰입니다. 유계 영역에서 경계가 $0$인 원소의 크기는 기울기만으로 잴 수 있습니다.

## 증명

:::idea
$\omega = \pi/d$로 두고 $c(t) = \omega\cos(\omega(t - \alpha))/\sin(\omega(t - \alpha))$를 씁니다. $c$는 $(\alpha, \alpha + d)$에서 $c' + c^2 = -\omega^2$을 만족합니다. $(\partial_j\varphi - c\varphi)^2$의 적분이 $0$ 이상이라는 것을 풀어 쓰면 됩니다.
:::

:::hint
$2\int c\varphi\,\partial_j\varphi$를 부분적분으로 $\varphi^2$의 적분으로 바꾸세요. $c$는 띠의 양 끝에서 정의되지 않지만 $\varphi$는 그 가까이에서 $0$입니다.
:::

:::proof
**1의 증명.** $\varphi \in C_c^1(\Omega)$라 하자. $\omega = \pi/d$로 두고 $x \in \Omega$에서
$$
c(x) = \frac{\omega\cos(\omega(x_j - \alpha))}{\sin(\omega(x_j - \alpha))}
$$
로 정한다. $0 < \omega(x_j - \alpha) < \pi$이므로 분모는 양수이고([[inverse-cosine|역코사인]]의 (1)의 (ii)), $c$는 $\Omega$에서 연속미분가능하며 [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]에 의해
$$
\partial_jc = -\omega^2 - c^2
$$
이다. [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]]의 (5)에 의해 $c\varphi \in C_c^1(\Omega)$이므로, 공간 𝐇¹₀(Ω) 의 (5)를 $J_\Omega\varphi$와 $J_\Omega(c\varphi)$에 쓰면
$$
\int_\Omega c\varphi\,\partial_j\varphi = -\int_\Omega \varphi\,(\varphi\,\partial_jc + c\,\partial_j\varphi)
$$
이고, 따라서 $2\int_\Omega c\varphi\,\partial_j\varphi = -\int_\Omega \varphi^2\,\partial_jc$이다. 그러므로
$$
\begin{aligned}
0 &\le \int_\Omega (\partial_j\varphi - c\varphi)^2 \\
&= \int_\Omega (\partial_j\varphi)^2 + \int_\Omega (\partial_jc + c^2)\varphi^2 \\
&= \int_\Omega (\partial_j\varphi)^2 - \omega^2\int_\Omega \varphi^2
\end{aligned}
$$
이다. 곧 $u = J_\Omega\varphi$에서 부등식이 성립한다. 양변은 $u \in \mathbf{H}^1(\Omega)$의 연속함수이고 이런 원소는 공간 𝐇¹₀(Ω) 의 (1)에 의해 $\mathbf{H}^1_0(\Omega)$에서 조밀하므로 모든 $u \in \mathbf{H}^1_0(\Omega)$에서 성립한다.

**2의 증명.** (1)에 의해 모든 $j$에서 $\pi^2\ell_j^{-2}\lVert u \rVert^2 \le \lVert \mathsf{D}_ju \rVert^2$이다. $j$에 대하여 더한다.

**3의 증명.** $\lVert u \rVert_{\mathbf{H}^1}^2 = \lVert u \rVert^2 + \lVert \mathsf{D}u \rVert^2$이므로 왼쪽 부등식은 분명하고, 오른쪽은 (1)에서 나온다. $\langle \mathsf{D}u, \mathsf{D}v \rangle$는 대칭이고 두 자리에서 선형이며, $\lVert \mathsf{D}u \rVert = 0$이면 오른쪽 부등식에서 $u = 0$이므로 내적이다. 두 노름이 서로를 상수배로 누르므로 수렴하는 수열과 [[complete-metric-space|코시 수열]]이 같고, $\mathbf{H}^1_0(\Omega)$는 공간 𝐇¹₀(Ω) 의 (2)에 의해 $\mathbf{H}^1$의 노름으로 가분인 힐베르트 공간이므로 이 내적으로도 그렇다.

**4의 증명.** $s$는 $\mathbb{R}^n$에서 매끄럽고 $\partial\Omega$에서 $0$이므로 [[vanishing-boundary-values-criterion|경계에서 0 인 연속함수]]의 (2)에 의해 $J_\Omega s \in \mathbf{H}^1_0(\Omega)$이고 $\mathsf{D}_jJ_\Omega s = J_\Omega\partial_js$이다. $\Omega$에서 $s > 0$이므로 $J_\Omega s \ne 0$이다. $\partial_js$도 연속미분가능하고 편도함수가 유계이며 $\partial_j\partial_js = -(\pi/\ell_j)^2s$이므로, 공간 𝐇¹₀(Ω) 의 (5)에 의해
$$
\begin{aligned}
\lVert \mathsf{D}_jJ_\Omega s \rVert^2 &= -\langle J_\Omega s, J_\Omega\partial_j\partial_js \rangle \\
&= \frac{\pi^2}{\ell_j^2}\lVert J_\Omega s \rVert^2
\end{aligned}
$$
이다. 이 상자는 (1)의 가정을 $\alpha = 0$, $d = \ell_j$로, (2)의 가정을 $\ell_1, \dots, \ell_n$으로 만족하고 두 부등식에서 등호가 성립한다.

**5의 증명.** (i) $u = J_\Omega1$은 $0$이 아니고 $\mathsf{D}u = 0$이다.

(ii) $\beta \in C_c^\infty(\mathbb{R}^n)$이 $0$이 아니라 하고 $R > 0$에서 $\varphi_R(x) = \beta(x/R)$로 두자. [[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]의 (5)에 의해 $\lVert J\varphi_R \rVert^2 = R^n\lVert J\beta \rVert^2$이고 $\lVert \mathsf{D}J\varphi_R \rVert^2 = R^{n-2}\lVert \mathsf{D}J\beta \rVert^2$이다(여기서 $J = J_{\mathbb{R}^n}$). 그런 $C$가 있다면 모든 $R > 0$에서 $R\lVert J\beta \rVert \le C\lVert \mathsf{D}J\beta \rVert$이어야 하지만, $\lVert J\beta \rVert > 0$이므로 $R$가 크면 거짓이다.
:::

## 예시와 반례

:::example[원판에서의 상수]
$n = 2$이고 $\Omega = B(0, 1)$이면 두 방향의 너비가 모두 $2$입니다. (1)은 $\lVert u \rVert \le \frac{2}{\pi}\lVert \mathsf{D}u \rVert$를, (2)는 더 좋은 $\lVert u \rVert \le \frac{\sqrt2}{\pi}\lVert \mathsf{D}u \rVert$를 줍니다. $\sqrt2/\pi$는 약 $0.450$입니다. 원판은 상자가 아니므로 이것이 가장 좋은 상수라고 말하지 않습니다.
:::

:::example[유계가 아닌 띠]
$\Omega = \{x \in \mathbb{R}^2 : 0 < x_2 < 1\}$은 유계가 아니지만 (1)에 의해 모든 $u \in \mathbf{H}^1_0(\Omega)$에서 $\lVert u \rVert \le \frac1\pi\lVert \mathsf{D}_2u \rVert$입니다. 한 방향으로만 갇혀 있으면 충분합니다.
:::

:::counterexample[한쪽만 묶으면 상수가 달라진다]
$\Omega = (0, 1)$에서 $f(t) = \sin(\pi t/2)$는 $0$에서만 $0$입니다. $\int_0^1 f^2 = \frac12$이고 $\int_0^1 (f')^2 = \frac{\pi^2}{8}$이므로 $\lVert J_\Omega f \rVert = \frac{2}{\pi}\lVert \mathsf{D}_1J_\Omega f \rVert$입니다. $\mathbf{H}^1_0(\Omega)$의 원소가 아니며, (1)의 상수 $\frac1\pi$로는 부등식이 성립하지 않습니다.
:::

## 확인 질문

:::check[Ω 가 공집합이면 (1)은 무엇을 말하는가?]
$\mathbf{H}^1_0(\emptyset) = \{0\}$이므로 $0 \le 0$입니다. 어떤 $d > 0$을 잡아도 참입니다.
:::

:::check[상수함수는 기울기가 0 인데 (1)과 어긋나지 않는가?]
어긋나지 않습니다. $\Omega$가 띠에 들고 상수함수가 $\mathbf{L}^2(\Omega)$의 $0$이 아닌 원소를 주면, 그 원소는 $\mathbf{H}^1_0(\Omega)$에 들지 않습니다. 유계일 때는 [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]의 (7)이고, 거꾸로 (1)에서도 바로 나옵니다.
:::
