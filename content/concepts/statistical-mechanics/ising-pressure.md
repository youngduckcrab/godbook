---
title: 압력의 존재
title_en: Existence of the Pressure
aliases: [압력, 열역학적 극한, 자유 에너지 밀도, 이징 모형의 압력, pressure, thermodynamic limit, free energy density]
kind: theorem
field: statistical-mechanics
msc: ["82B20", "82B05"]
level: undergrad
summary: 상자의 분배함수의 로그를 점의 개수로 나눈 수는 상자를 키우면 수렴하고, 극한은 경계 조건에 따라 달라지지 않는다. 이 극한을 압력이라 한다. 압력은 외부장과 역온도의 볼록함수이고 두 변수에 대하여 완만하게 변한다.
requires: [lattice-ising-model, ising-model-on-a-finite-graph, ising-chain-transfer-matrix, griffiths-first-inequality, limit-of-sequence, cauchy-sequence, cauchy-iff-convergent, limits-preserve-inequalities, archimedean-property, convex-function, convexity-by-derivatives, derivative-and-monotonicity, natural-logarithm, laws-of-exponential-function, hyperbolic-cosine-and-sine, division-theorem, number-of-functions, sum-over-a-finite-set, triangle-inequality, absolute-value]
proof: full
sources:
  - ref: hohm-statistical-physics-notes
    loc: "2.2절 Thermodynamic Limit and Phase Transitions (pp.7–8), 식 (2.26) (p.7); 2.3절, 식 (2.38)–(2.40) (p.10)"
    checked: original
    note: "출처는 점마다의 자유 에너지의 극한을 열역학적 극한이라 부르고 그 뜻을 설명한다. 외부장이 0일 때 (5)의 값은 원 모양의 줄에서 구한 (2.38)–(2.40)과 같다."
  - ref: duminil-copin-ising-potts-lectures
    loc: "1.3.3 소절, Exercise 21 (p.19)"
    checked: original
    note: "출처의 연습문제는 무작위 덩어리 모형에서 한 변의 길이가 두 배씩 커지는 상자를 써서 자유 에너지의 존재와 볼록성을 보이라는 것이다. 이 항목의 증명은 이징 모형에서 길이가 m인 상자로 길이가 N인 상자를 채우는 것이고, 두 상자의 값의 차를 직접 어림한다."
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "11절, Proposition 11.10과 증명 (pp.108–110)"
    checked: original
    note: "출처는 유한한 범위의 상호작용에서 압력의 극한이 있고 경계 조건에 따라 달라지지 않는다는 것을 적는다. 큰 상자를 작은 상자로 나누고 상자 사이의 상호작용을 겉넓이로 어림해 코시 수열임을 보이는 증명이고, (1)의 증명과 같은 발상이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$d$, $\mathbb{Z}^d$, $\Lambda_n$, 경계 조건, $Z^{\eta}_{\Lambda;\beta,h}$는 [[lattice-ising-model|격자 위의 이징 모형과 경계 조건]]의 것이다. $\beta$는 $0$ 이상인 실수, $h$는 실수이다. 자연수 $N$에 대하여 $B_N = \{x \in \mathbb{Z}^d : \text{모든 } i \text{에서 } 1 \le x(i) \le N\}$이라 하고
$$
\psi_N(\beta, h) = N^{-d} \ln Z^{\mathrm{f}}_{B_N;\beta,h}
$$
로 둔다. 다음이 성립한다.

1. (존재) $N$번째 항이 $\psi_N(\beta, h)$인 수열은 수렴한다. 그 극한을 $\psi(\beta, h)$로 쓰고 **압력**(pressure)이라 한다. $d$를 밝혀야 하면 $\psi_d$로 쓴다. 모든 자연수 $m$에서
   $$
   |\psi(\beta, h) - \psi_m(\beta, h)| \le \frac{d\beta}{m}
   $$
   이다.
2. (경계 조건은 상관없다) $0$ 이상인 모든 정수 $n$과 $\Lambda_n$의 모든 경계 조건 $\eta$에서
   $$
   \begin{aligned}
   &\Bigl|\frac{1}{|\Lambda_n|}\ln Z^{\eta}_{\Lambda_n;\beta,h} - \psi(\beta, h)\Bigr| \\
   &\quad \le \frac{3d\beta}{2n + 1}
   \end{aligned}
   $$
   이다. 따라서 $n$마다 $\Lambda_n$의 경계 조건 $\eta_n$이 정해져 있으면 $|\Lambda_n|^{-1}\ln Z^{\eta_n}_{\Lambda_n;\beta,h}$는 $\psi(\beta, h)$로 수렴한다.
3. (크기와 대칭) $\ln(2\cosh h) \le \psi(\beta, h) \le \ln(2\cosh h) + d\beta$이고 $\psi(\beta, -h) = \psi(\beta, h)$이다. 특히 $\psi(0, h) = \ln(2\cosh h)$이다.
4. (볼록성과 변화의 크기) $\beta$를 고정하면 $\psi(\beta, h)$는 $h$의 $\mathbb{R}$ 위의 [[convex-function|볼록함수]]이고, $h$를 고정하면 $\beta$의 $[0, \infty)$ 위의 볼록함수이며 단조증가한다. $\beta'$이 $0$ 이상인 실수이고 $h'$이 실수이면
   $$
   \begin{aligned}
   &|\psi(\beta, h) - \psi(\beta', h')| \\
   &\quad \le d\,|\beta - \beta'| + |h - h'|
   \end{aligned}
   $$
   이다.
5. ($1$차원) $d = 1$이면
   $$
   \begin{aligned}
   &\psi_1(\beta, h) = \ln\Bigl(e^{\beta}\cosh h \\
   &\qquad + \sqrt{e^{2\beta}\sinh^2 h + e^{-2\beta}}\Bigr)
   \end{aligned}
   $$
   이다.
:::

:::english
Let $d$, $\mathbb{Z}^d$, $\Lambda_n$, boundary conditions and $Z^\eta_{\Lambda;\beta,h}$ be as in the lattice Ising model, with $\beta \ge 0$ and $h$ real. For a natural number $N$ let $B_N$ be the set of $x \in \mathbb{Z}^d$ with $1 \le x(i) \le N$ for all $i$, and put $\psi_N(\beta, h) = N^{-d}\ln Z^{\mathrm{f}}_{B_N;\beta,h}$. The following hold.

1. (Existence) The sequence $\psi_N(\beta, h)$ converges. Its limit is written $\psi(\beta, h)$, or $\psi_d$ if $d$ has to be shown, and called the **pressure**. For every natural number $m$, $|\psi(\beta, h) - \psi_m(\beta, h)| \le d\beta/m$.
2. (Boundary conditions do not matter) For every integer $n \ge 0$ and every boundary condition $\eta$ for $\Lambda_n$, $\bigl||\Lambda_n|^{-1}\ln Z^\eta_{\Lambda_n;\beta,h} - \psi(\beta, h)\bigr| \le 3d\beta/(2n+1)$. Hence if a boundary condition $\eta_n$ for $\Lambda_n$ is given for each $n$, then $|\Lambda_n|^{-1}\ln Z^{\eta_n}_{\Lambda_n;\beta,h} \to \psi(\beta, h)$.
3. (Size and symmetry) $\ln(2\cosh h) \le \psi(\beta, h) \le \ln(2\cosh h) + d\beta$ and $\psi(\beta, -h) = \psi(\beta, h)$. In particular $\psi(0, h) = \ln(2\cosh h)$.
4. (Convexity and variation) For fixed $\beta$, $\psi(\beta, h)$ is a convex function of $h$ on $\mathbb{R}$; for fixed $h$ it is a convex and nondecreasing function of $\beta$ on $[0, \infty)$. For $\beta' \ge 0$ and real $h'$, $|\psi(\beta, h) - \psi(\beta', h')| \le d|\beta - \beta'| + |h - h'|$.
5. (One dimension) If $d = 1$, then $\psi_1(\beta, h) = \ln\bigl(e^\beta\cosh h + \sqrt{e^{2\beta}\sinh^2 h + e^{-2\beta}}\bigr)$.
:::

## 직관

큰 상자를 같은 크기의 작은 상자들로 나누고 그 사이의 변을 끊었다고 합시다. 끊은 뒤에는 작은 상자들이 서로 독립이라 분배함수는 곱이 되고, 로그를 점의 개수로 나눈 값은 작은 상자 하나의 값과 같습니다. 끊은 변의 개수를 전체 점의 개수로 나누면 $d/m$ 이하이므로, 한 변이 $m$인 상자는 벌써 극한을 $d\beta/m$ 안에서 맞힙니다.

이런 일이 가능한 것은 상호작용이 이웃 사이에만 있기 때문입니다. 겉넓이가 부피에 견주어 작아지는 것이 핵심이고, 그래서 바깥에 무엇이 있는지도 극한에서는 보이지 않습니다. 압력은 경계 조건을 구별하지 못합니다. 그러나 압력의 기울기는 다를 수 있고, 볼록함수에 꺾인 점이 생기면 그 자리가 상전이입니다.

볼록성은 유한한 상자에서 물려받습니다. 분배함수의 로그의 이계도함수는 분산이라 $0$ 이상이고, 볼록함수의 극한은 볼록합니다. 그러나 미분가능성은 극한에서 물려받지 못할 수 있습니다.

## 증명

:::idea
$N = qm + r$로 나누고 $B_N$을 $q^d$개의 $B_m$의 평행이동과 나머지로 나눈다. 조각 사이의 변의 상호작용을 $0$으로 바꾸면 분배함수가 곱이 되고, 로그의 변화는 바꾼 변의 개수의 $\beta$배 이하이다.
:::

:::hint
나머지의 점은 어떤 좌표가 $qm$보다 크므로 많아야 $d\,m\,N^{d-1}$개이다.
:::

:::hint
$N \ge m^2$이면 두 오차가 모두 $\frac{1}{m}$의 상수배이다.
:::

:::proof
$\ell = \ln(2\cosh h)$로 쓴다. 격자 위의 이징 모형의 번호는 "격자 (n)"으로 쓴다.

**(1)** 격자 (2)의 (iii)과 (i)에 의해 모든 $N$에서
$$
\ell \le \psi_N(\beta, h) \le \ell + d\beta
$$
이다. $m \le N$인 자연수 $m$, $N$을 잡고 $N = qm + r$, $0 \le r < m$으로 쓴다. $q \ge 1$이다. $B_{qm}$은 $B_m$의 평행이동 $q^d$개로 겹치지 않게 나뉜다. 이것을 블록이라 하고 $R = B_N - B_{qm}$이라 하자. $B_N$의 변 가운데 한 블록 안에 두 끝이 있지 않은 것 전체를 $F$라 하자.

- $R$의 점은 어떤 $i$에서 $qm < x(i) \le N$이므로 $|R| \le d\,r\,N^{d-1} \le d\,m\,N^{d-1}$이다.
- $F$의 변 가운데 $R$의 점을 끝으로 갖는 것은 $2d|R|$개 이하이다. 나머지는 두 블록을 잇는 $\{x, x + e_i\}$이고, 이때 $x \in B_{qm}$이고 $x(i)$는 $m$의 배수이다. $i$마다 이런 $x$는 $q(qm)^{d-1}$개이므로 모두 $d\,q\,(qm)^{d-1} = d(qm)^d/m \le dN^d/m$개 이하이다.

$F$의 변의 상호작용을 $0$으로 바꾼 자유 경계 조건의 분배함수를 $Z'$이라 하자. 배열마다 가중치의 비가 $\exp(-\beta|F|)$ 이상 $\exp(\beta|F|)$ 이하이므로 $|\ln Z^{\mathrm{f}}_{B_N} - \ln Z'| \le \beta|F|$이다. 바꾼 뒤에는 서로 다른 블록 사이에도, $R$의 점에 붙은 변에도 상호작용이 없으므로, [[ising-model-on-a-finite-graph|유한 그래프 위의 이징 모형]]의 (4)의 (ii), (iii)을 되풀이하고 격자 (1)을 쓰면
$$
\begin{aligned}
\ln Z' &= q^d \ln Z^{\mathrm{f}}_{B_m} + |R|\,\ell \\
&= (qm)^d\,\psi_m + |R|\,\ell \\
&= N^d\,\psi_m + |R|(\ell - \psi_m)
\end{aligned}
$$
이다. $|\ell - \psi_m| \le d\beta$이므로
$$
\begin{aligned}
|\psi_N - \psi_m| &\le \frac{\beta|F| + |R|\,d\beta}{N^d} \\
&\le \frac{d\beta}{m} + \frac{3d^2\beta\,m}{N}
\end{aligned}
$$
이다.

$0 < \varepsilon$이라 하고 $2d\beta(1 + 3d)/m < \varepsilon$인 자연수 $m$을 잡으면, $m^2$ 이상인 모든 $N$, $N'$에서 $|\psi_N - \psi_{N'}| \le 2d\beta(1 + 3d)/m < \varepsilon$이다. 그래서 $(\psi_N)$은 코시 수열이고 [[cauchy-iff-convergent|수렴한다]]. $m$을 고정하고 $N$을 키우면 [[limits-preserve-inequalities|극한과 부등식]]에 의해 $|\psi - \psi_m| \le d\beta/m$이다.

**(2)** $\Lambda_n$은 $B_{2n+1}$의 평행이동이므로 격자 (1)에 의해 $|\Lambda_n|^{-1}\ln Z^{\mathrm{f}}_{\Lambda_n} = \psi_{2n+1}$이다. 격자 (2)의 (i), (ii)에 의해 $\eta$로 바꿀 때의 변화는 $\beta \cdot 2d(2n+1)^{d-1}/(2n+1)^d = 2d\beta/(2n + 1)$ 이하이다. (1)의 어림과 더한다.

**(3)** 증명의 첫 부등식에서 $N$을 키운다. 격자 (4)에서 자유 경계 조건이면 $\psi_N(\beta, -h) = \psi_N(\beta, h)$이므로 극한도 그렇다.

**(4)** 유한한 그래프에서 유한 그래프 위의 이징 모형의 (8)에 의해 $\ln Z^{\mathrm{f}}_{B_N}$은 $h$에 대하여 두 번 미분가능하고 도함수는 $\langle X \rangle$, 이계도함수는 $\langle X^2 \rangle - \langle X \rangle^2 = \langle (X - \langle X \rangle)^2 \rangle \ge 0$이다. 여기서 $X = \sum_{x \in B_N}\sigma_x$이다. $\beta$에 대해서는 $X = \sum_{e \in \mathbb{E}_{B_N}}\sigma_e$로 바꾼 것이 성립한다. 따라서 $\psi_N$은 $h$에 대하여, 그리고 $\beta$에 대하여 볼록함수이다([[convexity-by-derivatives|도함수와 볼록함수]]). 볼록함수의 부등식은 점 셋에서의 값의 부등식이므로 극한에서도 성립한다.

$0 \le h$이면 $\beta$에 대한 도함수 $\sum_e \langle \sigma_e \rangle$는 [[griffiths-first-inequality|그리피스의 첫째 부등식]]에 의해 $0$ 이상이므로 $\psi_N$은 $\beta$에 대하여 [[derivative-and-monotonicity|단조증가]]하고, 극한도 그렇다. $h < 0$이면 (3)의 대칭을 쓴다.

$(\beta, h)$를 $(\beta', h')$으로 바꾸면 배열의 가중치의 지수는 많아야 $|\beta - \beta'|\,|\mathbb{E}_{B_N}| + |h - h'|\,N^d \le (d|\beta - \beta'| + |h - h'|)N^d$만큼 변한다. 분배함수의 로그도 그만큼까지만 변하므로, $N^d$으로 나누고 $N$을 키운다.

**(5)** $d = 1$이면 $G_{B_N}$은 점 $N$개가 한 줄로 이어진 그래프이고, 이 극한은 [[ising-chain-transfer-matrix|1차원 이징 모형과 전달행렬]]의 (3)이다. 진술의 괄호 안이 거기의 $\lambda_+(h)$이다.
:::

## 예시와 반례

:::example[1차원에서 어림의 크기]
$d = 1$, $h = 0$이면 $Z^{\mathrm{f}}_{B_N} = 2(2\cosh \beta)^{N-1}$이므로 $\psi_N = \ln 2 + \bigl(1 - \frac{1}{N}\bigr)\ln\cosh\beta$이고 $\psi = \ln(2\cosh\beta)$입니다. 차 $\frac{1}{N}\ln\cosh\beta$는 $\frac{\beta}{N}$ 이하이고, $\beta$가 크면 $\ln\cosh\beta$는 $\beta - \ln 2$에 가까우므로 (1)의 어림은 이때 거의 정확합니다.
:::

:::counterexample[미분가능성은 극한에서 물려받지 못할 수 있다]
$g_N(h) = \frac{1}{N}\ln(2\cosh(Nh))$는 $h$의 무한 번 미분가능한 볼록함수이고 $|h| \le g_N(h) \le |h| + \frac{1}{N}\ln 2$이므로 $|h|$로 수렴합니다. 극한 $|h|$는 $0$에서 미분가능하지 않습니다. $g_N$은 $N$개의 스핀이 모두 같은 값만 가질 수 있는 모형의 분배함수의 로그를 $N$으로 나눈 것입니다. 압력이 볼록하다는 (4)에서 압력의 미분가능성까지 얻을 수는 없습니다.
:::

## 확인 질문

:::check[β = 0일 때 (1)의 어림은 무엇을 말하는가?]
오른쪽이 $0$이므로 모든 $m$에서 $\psi_m(0, h) = \psi(0, h) = \ln(2\cosh h)$입니다. 상호작용이 없으면 상자의 크기가 상관없습니다.
:::

:::check[h가 매우 클 때 압력은 어떤 직선에 가까운가?]
(3)에 의해 $h > 0$이면 $\ln(2\cosh h) = h + \ln(1 + e^{-2h})$이므로 $h \le \psi(\beta, h) \le h + \ln(1 + e^{-2h}) + d\beta$입니다. 모든 스핀이 $1$인 배열 하나의 가중치만 보면 $B_N$에서 $\exp(\beta|\mathbb{E}_{B_N}| + hN^d)$이고 $|\mathbb{E}_{B_N}|/N^d = d(1 - \frac{1}{N})$이므로 $\psi(\beta, h) \ge h + d\beta$이기도 합니다. 그래서 $h$가 커지면 $\psi(\beta, h)$는 $h + d\beta$에 가까워집니다.
:::
