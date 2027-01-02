---
title: 상자 안의 입자
title_en: A Particle in a Box
aliases: [무한히 깊은 우물, 구간에 갇힌 입자, 상자의 에너지 준위, infinite square well, particle in a box, quantum confinement]
kind: proposition
field: partial-differential-equations
msc: ["35Q41", "81Q05", "35P10"]
level: grad
summary: "벽에서 0인 조건으로 구간과 상자에 갇힌 자유 입자의 에너지 준위와 정상상태를 모두 구한다. 에너지가 겹치는 수, 포물선 모양의 처음 상태와 상수인 처음 상태의 전개, 벽이 받는 힘을 계산하고, 방정식을 글자 그대로 만족하지 않는 처음 상태를 알아본다."
requires: [schrodinger-equation-by-eigenfunctions, eigenfunction-expansion-for-the-poisson-equation, vanishing-boundary-values-criterion, orthonormal-basis-of-a-hilbert-space, schrodinger-equation-and-probability-current, complex-l2-and-sobolev-spaces, weierstrass-m-test, unitary-groups-and-their-generators]
proof: full
sources:
  - ref: rosu-elementary-quantum-mechanics
    loc: "2장 b. Well of infinite depth, 식 (69)–(74) (pp.35–36); Problem 2.3, 식 (99)–(114) (pp.43–44)"
    checked: original
    note: "식 (73), (74)가 ℏ = m = 1, a = ℓ 일 때 (1)의 n = 1 인 경우이다. 출처는 방정식의 해 가운데 양 끝에서 0인 것을 찾는다. 그것이 모두라는 것, 곧 기저를 이룬다는 것은 여기서는 앞 항목의 결과에서 가져온다. Problem 2.3 은 왼쪽 끝이 0 이 아닌 폭 2a 의 상자에서 같은 준위와 함수를 구한다."
  - ref: cohen-lecture-notes-in-quantum-mechanics
    loc: "[39.1] Hard walls, 식 (39.1)–(39.6) (pp.188–189); [10.5] Definition of generalized forces, 식 (10.30) (p.54)"
    checked: original
    note: "벽 밖의 퍼텐셜을 무한히 크게 하면 벽에서 0이라는 조건이 나온다는 설명이 [39.1]에 있고, 이 항목은 그 조건에서 시작한다. 벽을 dL 만큼 옮길 때 섭동의 대각 성분 (39.6)은 −π²n²/(mL³) 이고, 부호를 바꾸면 (5)의 힘이다. 힘을 −∂H/∂X 로 정하는 것은 식 (10.30)을 따른다."
  - ref: laugesen-spectral-theory-pde
    loc: "Chapter 2, One dimension 2. Interval, (a) Dirichlet BC (p.15); Two dimensions 1. Rectangle, (a) Dirichlet BC (pp.16–17)"
    checked: original
    note: "구간과 직사각형의 디리클레 고유함수와 고윳값이 있다. 출처의 고윳값은 −Δ 의 것이므로 여기의 에너지의 두 배이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\ell_1, \dots, \ell_n > 0$이고 $Q = (0, \ell_1) \times \cdots \times (0, \ell_n)$이며 $V = 0$이다. $U$와 $A$는 이 $Q$와 $V$에 대한 [[schrodinger-equation-by-eigenfunctions|고유함수로 푸는 슈뢰딩거 방정식]]의 유니터리 군과 생성작용소이다. $m \in \mathbb{N}^n$마다
$$
\begin{aligned}
S_m(x) &= \prod_{j=1}^{n}\sin\frac{\pi m_jx_j}{\ell_j}, \\
E_m &= \frac{\pi^2}{2}\sum_{j=1}^{n}\frac{m_j^2}{\ell_j^2}, \\
s_m &= \Bigl(\frac{2^n}{\ell_1\cdots\ell_n}\Bigr)^{1/2}JS_m
\end{aligned}
$$
으로 둔다. 번호 $m_j$는 모두 $1$ 이상이다. 다음이 성립한다.

1. (**준위와 정상상태**) $\{s_m : m \in \mathbb{N}^n\}$은 $\mathbf{L}^2(Q; \mathbb{C})$의 정규직교 기저이고 $As_m = E_ms_m$이며
   $$
   U(t)u = \sum_{m \in \mathbb{N}^n}e^{-iE_mt}\langle u, s_m \rangle s_m
   $$
   이다. 특히 $n = 1$, $Q = (0, \ell)$이면 준위는 $E_k = \dfrac{k^2\pi^2}{2\ell^2}$($k = 1, 2, \dots$)이고 정상상태는 $\sqrt{\frac2\ell}\sin\frac{k\pi x}{\ell}$이며, 이 함수는 $(0, \ell)$ 안에서 정확히 $k - 1$개의 점에서 $0$이다.

2. (**겹치는 준위**) 수 $E$에 대하여 $Au = Eu$인 $u \in D(A)$ 전체의 차원은 $E_m = E$인 $m \in \mathbb{N}^n$의 개수이다. $n = 3$이고 $\ell_1 = \ell_2 = \ell_3 = \ell$이면 $E = \frac{\pi^2N}{2\ell^2}$일 때 $m_1^2 + m_2^2 + m_3^2 = N$인 $m$의 개수이고, $N = 3$이면 $1$, $N = 6$이면 $3$, $N = 27$이면 $4$이다.

3. (**포물선 모양의 처음 상태**) $Q = (0, 1)$이고 $u_0(x) = \sqrt{30}\,x(1 - x)$라 하자. $\lVert Ju_0 \rVert = 1$이고
   $$
   \begin{aligned}
   &\langle Ju_0, s_k \rangle \\
   &\ =
   \begin{cases}
   \dfrac{8\sqrt{15}}{\pi^3k^3} & (k\text{가 홀수}), \\[2ex]
   0 & (k\text{가 짝수})
   \end{cases}
   \end{aligned}
   $$
   이다. $Ju_0 \in D(A)$이고 $AJu_0 = J\sqrt{30}$(상수함수)이다. 에너지가 $E_1$인 확률은 $\frac{960}{\pi^6} = 0.99855\ldots$이고 에너지의 평균은
   $$
   \sum_{k=1}^{\infty}E_k|\langle Ju_0, s_k \rangle|^2 = 5
   $$
   이다. 또 급수
   $$
   \begin{aligned}
   &u(x, t) = \frac{8\sqrt{30}}{\pi^3} \\
   &\quad \cdot \sum_{k\text{ 홀수}}\frac{1}{k^3}\sin(k\pi x)\,e^{-ik^2\pi^2t/2}
   \end{aligned}
   $$
   는 $[0, 1] \times \mathbb{R}$에서 고르게 절대수렴하고 $U(t)Ju_0 = Ju(\cdot, t)$이다.

4. (**상수인 처음 상태**) $Q = (0, 1)$이고 $w = J1$이라 하자. $w \notin \mathbf{H}^1_0((0, 1); \mathbb{C})$이고 $\sum_{k=1}^{\infty}E_k|\langle w, s_k \rangle|^2 = \infty$이다. 따라서 $w \notin D(A)$이고, $U(t)w$는 모든 $t$에서 정해지지만 $t$에 대하여 C¹이 아니다.

5. (**벽이 받는 힘**) $n = 1$일 때
   $$
   -\frac{dE_k}{d\ell} = \frac{k^2\pi^2}{\ell^3} > 0
   $$
   이다.
:::

:::english
Let $\ell_1, \dots, \ell_n > 0$, $Q = (0, \ell_1) \times \cdots \times (0, \ell_n)$ and $V = 0$. Let $U$ and $A$ be the unitary group and generator of the eigenfunction method for this $Q$ and $V$. For $m \in \mathbb{N}^n$ put $S_m(x) = \prod_j\sin\frac{\pi m_jx_j}{\ell_j}$, $E_m = \frac{\pi^2}{2}\sum_j\frac{m_j^2}{\ell_j^2}$ and $s_m = \bigl(\frac{2^n}{\ell_1\cdots\ell_n}\bigr)^{1/2}JS_m$. All $m_j$ are at least $1$.

1. (**Levels and stationary states**) $\{s_m\}$ is an orthonormal basis of $\mathbf{L}^2(Q; \mathbb{C})$, $As_m = E_ms_m$, and $U(t)u = \sum_me^{-iE_mt}\langle u, s_m \rangle s_m$. For $n = 1$ and $Q = (0, \ell)$ the levels are $E_k = \frac{k^2\pi^2}{2\ell^2}$, the stationary states are $\sqrt{\frac2\ell}\sin\frac{k\pi x}{\ell}$, and this function has exactly $k - 1$ zeros in $(0, \ell)$.

2. (**Degenerate levels**) The dimension of the space of $u \in D(A)$ with $Au = Eu$ is the number of $m \in \mathbb{N}^n$ with $E_m = E$. For a cube ($n = 3$, all sides $\ell$) and $E = \frac{\pi^2N}{2\ell^2}$ this is the number of $m$ with $m_1^2 + m_2^2 + m_3^2 = N$: it is $1$ for $N = 3$, $3$ for $N = 6$ and $4$ for $N = 27$.

3. (**Parabolic initial state**) Let $Q = (0, 1)$ and $u_0(x) = \sqrt{30}\,x(1 - x)$. Then $\lVert Ju_0 \rVert = 1$, and $\langle Ju_0, s_k \rangle$ is $\frac{8\sqrt{15}}{\pi^3k^3}$ for odd $k$ and $0$ for even $k$. We have $Ju_0 \in D(A)$ and $AJu_0 = J\sqrt{30}$ (a constant function). The probability of the energy $E_1$ is $\frac{960}{\pi^6} = 0.99855\ldots$ and the mean energy $\sum_kE_k|\langle Ju_0, s_k \rangle|^2$ is $5$. The series
   $$
   \begin{aligned}
   &u(x, t) = \frac{8\sqrt{30}}{\pi^3} \\
   &\quad \cdot \sum_{k\text{ odd}}\frac{1}{k^3}\sin(k\pi x)\,e^{-ik^2\pi^2t/2}
   \end{aligned}
   $$
   converges absolutely and uniformly on $[0, 1] \times \mathbb{R}$ and $U(t)Ju_0 = Ju(\cdot, t)$.

4. (**Constant initial state**) Let $Q = (0, 1)$ and $w = J1$. Then $w \notin \mathbf{H}^1_0((0, 1); \mathbb{C})$ and $\sum_kE_k|\langle w, s_k \rangle|^2 = \infty$. Hence $w \notin D(A)$, and $U(t)w$ is defined for all $t$ but is not C¹ in $t$.

5. (**Force on the wall**) For $n = 1$, $-\frac{dE_k}{d\ell} = \frac{k^2\pi^2}{\ell^3} > 0$.
:::

## 직관

양 끝이 묶인 기타 줄에는 반 파장이 줄의 길이에 정수 번 들어가는 진동만 섭니다. 벽에서 $0$이어야 하는 파동도 같습니다. 반 파장이 $\ell/k$이면 운동량의 크기는 $k\pi/\ell$이고 에너지는 그 제곱의 절반입니다. 기타 줄과 다른 점은 진동수입니다. 줄에서는 진동수가 $k$에 비례하지만 여기서는 $k^2$에 비례합니다.

$k = 0$은 빠집니다. 그 함수는 $0$이기 때문입니다. 그래서 가장 낮은 에너지도 $0$이 아닙니다. 좁은 곳에 가두면 운동량이 흩어질 수밖에 없다는 불확정성이 여기서는 $\pi^2/(2\ell^2)$이라는 수로 나타납니다. 상자를 절반으로 줄이면 모든 준위가 네 배가 됩니다.

힘의 식은 고전적인 그림과도 맞습니다. 운동량이 $p = k\pi/\ell$인 공이 벽 사이를 오가면 오른쪽 벽에는 시간 $2\ell/p$마다 한 번 부딪치고, 그때마다 운동량 $2p$를 줍니다. 평균한 힘은 $2p \cdot \frac{p}{2\ell} = \frac{p^2}{\ell} = \frac{k^2\pi^2}{\ell^3}$으로 (5)와 같습니다.

(3)과 (4)는 처음 상태가 벽에서 어떻게 생겼는지가 왜 중요한지 보여 줍니다. 포물선은 벽에서 $0$이므로 계수가 $k^{-3}$으로 빨리 줄고, 상수는 벽에서 갑자기 끊기므로 $k^{-1}$로 천천히 줍니다.

## 증명

:::idea
기저는 푸아송 방정식에서 이미 찾은 것을 쓴다. 나머지는 계수를 적분으로 구하고, 생성작용소의 정의역을 앞 항목의 판정으로 읽는 일이다.
:::

:::hint
(4)에서는 홀수 $k$마다 $E_k|\langle w, s_k \rangle|^2$이 같은 값이다.
:::

:::proof
**1의 증명.** [[eigenfunction-expansion-for-the-poisson-equation|푸아송 방정식의 고유함수 전개]]의 (3)의 (i)에 의해 $s_m$ 전체를 $Q$의 디리클레 라플라시안의 고유계로 잡을 수 있고, $s_m$의 고윳값은 $\pi^2\sum_jm_j^2/\ell_j^2 = 2E_m$이다. 곧 $s_m$들은 $\mathbf{L}^2(Q)$의 정규직교 기저이고 $v \in \mathbf{H}^1_0(Q)$에서 $\frac12\sum_j\langle \mathsf{D}_js_m, \mathsf{D}_jv \rangle = E_m\langle s_m, v \rangle$이다. 실수부와 허수부를 더하면 복소수값 $v$에서도 그렇다. 그래서 [[schrodinger-equation-by-eigenfunctions|고유함수로 푸는 슈뢰딩거 방정식]]의 (1)의 기저로 이것을 쓸 수 있고 나머지는 그 항목의 (2)이다. $n = 1$일 때 $\sin\frac{k\pi x}{\ell}$는 $x = \frac{j\ell}{k}$($j$는 정수)에서만 $0$이고 그 가운데 $(0, \ell)$에 드는 것은 $j = 1, \dots, k - 1$이다.

**2의 증명.** $Au = Eu$이면 $(E_m - E)\langle u, s_m \rangle = 0$이므로 $u$는 $E_m = E$인 $s_m$들의 일차결합이다. $E_m$이 무한히 커지므로 그런 $m$은 유한 개이다. 거꾸로 그런 일차결합은 모두 조건을 만족한다. 정육면체에서 큰 것부터 적으면 $3 = 1 + 1 + 1$, $6 = 4 + 1 + 1$뿐이고 뒤의 것은 순서가 세 가지이다. $27$은 가장 큰 항이 $9$ 이상이어야 하고, $9 + 9 + 9$, $16 + 11$, $25 + 2$를 살피면 $11$은 두 양의 제곱수의 합이 아니고 $2 = 1 + 1$이므로 $9 + 9 + 9$와 $25 + 1 + 1$뿐이다. 순서까지 세면 $1 + 3 = 4$가지이다.

**3의 증명.** $30\int_0^1x^2(1 - x)^2dx = 30\bigl(\frac13 - \frac12 + \frac15\bigr) = 1$이다. 부분적분을 두 번 하면 $g(x) = x(1 - x)$가 양 끝에서 $0$이고 $g'' = -2$이므로
$$
\begin{aligned}
&\int_0^1g(x)\sin(k\pi x)\,dx \\
&\ = -\frac{1}{k^2\pi^2}\int_0^1g''(x)\sin(k\pi x)\,dx \\
&\ = \frac{2}{k^2\pi^2}\cdot\frac{1 - (-1)^k}{k\pi}
\end{aligned}
$$
이다. 여기에 $\sqrt{30}\cdot\sqrt2 = 2\sqrt{15}$를 곱하면 계수이다. $k = 1$일 때 제곱은 $\frac{64 \cdot 15}{\pi^6} = \frac{960}{\pi^6}$이다.

$u_0$은 $[0, 1]$에서 C¹이고 양 끝에서 $0$이므로 [[vanishing-boundary-values-criterion|경계에서 0 인 연속함수]]의 (2)의 (i)에 의해 $Ju_0 \in \mathbf{H}^1_0((0, 1); \mathbb{C})$이다. $\varphi \in C_c^\infty((0, 1); \mathbb{C})$이면 부분적분을 두 번 하여 $-\frac12\int u_0\overline{\varphi''} = -\frac12\int u_0''\overline{\varphi} = \int\sqrt{30}\,\overline{\varphi}$이다. [[schrodinger-equation-by-eigenfunctions|고유함수로 푸는 슈뢰딩거 방정식]]의 (2)의 (ii)에 의해 $Ju_0 \in D(A)$이고 $AJu_0 = J\sqrt{30}$이다. 같은 항목의 (3)에 의해 에너지의 평균은
$$
\begin{aligned}
&\frac12\int_0^1|u_0'(x)|^2dx \\
&\ = 15\int_0^1(1 - 2x)^2dx = 5
\end{aligned}
$$
이다. 급수는 $\sum k^{-3} < \infty$이므로 [[weierstrass-m-test|바이어슈트라스 M 판정법]]에 의해 고르게 절대수렴한다. 유계 구간에서 고르게 수렴하면 $\mathbf{L}^2$에서도 수렴하므로 그 합은 $U(t)Ju_0$을 준다.

**4의 증명.** 상수함수 $1$은 도함수가 $0$이므로 $w \in \mathbf{H}^1((0, 1); \mathbb{C})$이고, 끝에서 $0$이 아니므로 [[vanishing-boundary-values-criterion|경계에서 0 인 연속함수]]의 (3)에 의해 $w \notin \mathbf{H}^1_0$이다. 계수는 $\sqrt2\,\frac{1 - (-1)^k}{k\pi}$이므로 $k$가 홀수이면 $E_k|\langle w, s_k \rangle|^2 = \frac{k^2\pi^2}{2}\cdot\frac{8}{k^2\pi^2} = 4$이고 그 합은 $\infty$이다. $D(A) \subseteq \mathbf{H}^1_0$이므로 $w \notin D(A)$이고, 나머지는 [[schrodinger-equation-by-eigenfunctions|고유함수로 푸는 슈뢰딩거 방정식]]의 (2)의 (iii)이다.

**5의 증명.** $E_k = \frac{k^2\pi^2}{2}\ell^{-2}$을 $\ell$로 미분한다.
:::

## 예시와 반례

:::example[폭이 1 nm인 상자 속의 전자]
단위를 되돌리면 준위는 $\frac{k^2\pi^2\hbar^2}{2m\ell^2}$입니다. 전자를 폭 $\ell = 1$ nm인 상자에 가두면 $E_1 = 0.376$ eV입니다. 바닥 상태에서 다음 상태로 올리려면 $E_2 - E_1 = 3E_1 = 1.128$ eV가 들고, 이만한 에너지의 빛은 파장이 약 $1099$ nm인 적외선입니다.

폭을 $0.7$ nm로 줄이면 에너지는 $1/0.49$배가 되어 파장이 약 $539$ nm인 초록빛으로 옮겨 갑니다. 같은 물질의 작은 알갱이가 크기에 따라 다른 색을 띠는 현상의 가장 간단한 모형입니다.
:::

:::example[왼쪽과 오른쪽을 오가는 입자]
$(0, 1)$에서 처음 상태가 $\frac{1}{\sqrt2}(s_1 + s_2)$라 합시다. 확률밀도는
$$
\begin{aligned}
&\sin^2\pi x + \sin^22\pi x \\
&\ + 2\sin\pi x\sin2\pi x\,\cos\frac{3\pi^2t}{2}
\end{aligned}
$$
입니다. 왼쪽 절반에서 적분하면 입자가 왼쪽에 있을 확률은 $\frac12 + \frac{4}{3\pi}\cos\frac{3\pi^2t}{2}$입니다. 시각 $0$에는 $0.924$이고, 시각 $\frac{2}{3\pi} = 0.212$에는 $0.076$입니다. 그 두 배인 $0.424$마다 되돌아옵니다.
:::

:::counterexample[에너지가 같은 상태는 축을 바꾼 것뿐이라고 생각할 수 있다]
정육면체에서 $m = (1, 1, 2)$와 $(2, 1, 1)$의 에너지가 같은 것은 축의 이름을 바꾸어도 상자가 그대로이기 때문입니다. 그러나 $(3, 3, 3)$과 $(5, 1, 1)$의 에너지도 같습니다. 어떻게 축을 바꾸어도 한쪽이 다른 쪽이 되지 않습니다. $27$을 세 제곱수의 합으로 적는 방법이 두 가지라는 산수의 사정일 뿐입니다.
:::

:::counterexample[$-\frac12w'' = 0$이니 상수인 상태는 움직이지 않는다]
상수함수를 두 번 미분하면 $0$이므로 $U(t)w = w$라고 결론짓기 쉽습니다. 틀립니다. 그 미분은 벽에서 값이 $1$에서 $0$으로 끊기는 것을 보지 못합니다. $w$는 $D(A)$에 들지 않고 에너지의 평균은 $0$이 아니라 무한대입니다. 실제로 $\langle U(t)w, s_1 \rangle = e^{-i\pi^2t/2}\cdot\frac{2\sqrt2}{\pi}$와 $\langle U(t)w, s_3 \rangle = e^{-9i\pi^2t/2}\cdot\frac{2\sqrt2}{3\pi}$는 서로 다른 빠르기로 돕니다.
:::

:::counterexample[다항식으로 시작해도 벽까지 매끄럽지는 않다]
(3)의 $u$가 $[0, 1] \times \mathbb{R}$에서 $x$의 이계와 $t$의 일계까지 연속인 편도함수를 갖고 방정식을 만족한다고 해 봅시다. 벽에서는 늘 $u(0, t) = 0$이므로 $\partial_tu(0, 0) = 0$입니다. 그런데 $-\frac12\partial_1\partial_1u(0, 0) = \sqrt{30}$이어서 방정식이 맞지 않습니다. $Ju_0$은 $D(A)$에 들어 $U(t)Ju_0$은 $\mathbf{L}^2$의 뜻으로 C¹인 해이지만, 모서리까지 매끄러운 해는 아닙니다.
:::

## 확인 질문

:::check[구간의 길이를 두 배로 늘이면 가장 낮은 에너지와 벽이 받는 힘은 몇 배가 되는가?]
에너지는 $\ell^{-2}$에 비례하므로 $\frac14$배, 힘은 $\ell^{-3}$에 비례하므로 $\frac18$배입니다.
:::

:::check[에너지의 평균이 $5$인데 가장 낮은 준위가 $4.93$이면, (3)의 상태는 거의 $s_1$인가?]
그렇습니다. $E_1$인 확률이 $0.9986$입니다. 일반으로도 에너지의 평균이 $E_1$에 가까우면 그렇습니다. $E_1$이 아닌 확률을 $r$이라 하면 평균은 $E_1 + r(E_2 - E_1)$ 이상이므로 $r \le \frac{5 - 4.935}{3 \cdot 4.935} = 0.0044$입니다. 실제의 $r$은 짝수 번째 계수가 $0$이어서 이보다 작습니다.
:::
