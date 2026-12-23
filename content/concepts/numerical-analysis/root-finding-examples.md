---
title: 비선형 방정식의 예
title_en: Examples of Solving Nonlinear Equations
aliases: [헤론의 방법, 바빌로니아 방법, 제곱근의 뉴턴 방법, 뉴턴 방법의 순환, Heron's method, Babylonian method]
kind: proposition
field: numerical-analysis
msc: ["65H05", "65H10"]
level: undergrad
summary: "앞의 정리들을 네 방정식에 쓴다. 제곱근을 구하는 헤론의 방법은 어떤 양수에서 시작해도 수렴하고 오차의 비가 매번 제곱된다. 어떤 삼차 다항함수에서는 뉴턴 반복열이 두 수 사이를 돌고, 그 가까이에서 시작한 것도 수렴하지 않는다. 변수가 둘인 연립방정식의 근이 있는 원판을 뉴턴–칸토로비치 정리로 정하고, 코사인의 고정점을 고정점 반복과 뉴턴 방법으로 구해 견준다."
requires: [real-number-arithmetic, order-properties-of-reals, interval, open-set-in-metric-space, absolute-value, power-of-a-real-number, square-root-exists, limit-of-sequence, limit-is-unique, subsequence, comparison-with-null-sequence, geometric-sequence-limit, continuous-function, sequences-and-continuity, injective-surjective-bijective, derivative, derivative-rules, mean-value-theorem, derivative-of-power, chain-rule, derivative-and-monotonicity, continuously-differentiable, higher-derivative, contraction-mapping, contraction-on-intervals, cosine-and-sine, derivatives-of-cosine-and-sine, standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, open-ball, matrix, invertible-matrix, operator-norm, operator-norm-properties, partial-derivative, jacobian-matrix, continuously-differentiable-map, bisection-and-order-of-convergence, local-convergence-of-fixed-point-iteration, newton-method, newton-method-in-rn, newton-kantorovich-theorem]
proof: full
sources:
  - ref: vaes-numerical-analysis
    loc: "A numerical experiment 절, notes/mainmatter/nonlinear_equations.typ:831–927, 장 끝의 연습문제 931–934, 1029–1040"
    checked: original
    note: "2의 제곱근에서 (1)의 반복이 뉴턴 방법과 같다는 것과 'ancient Babylonian method'라는 이름을 적는다. 연습문제 931–934는 (4)의 방정식 x = cos x를 이분법으로 풀게 한다. 연습문제 1029–1040은 포물선과 원의 교점을 고정점 방법으로 구하게 한다. (3)과 종류가 같고 방정식이 다르다."
  - ref: dionne-numerical-analysis
    loc: "Exercises 절, solve_equ_A.tex:1525–1569, 1829–1835, 2257–2334; Newton's Method 절의 예 597–627"
    checked: original
    note: "(1)의 반복이 모든 양수에서 시작해 수렴한다는 것을 묻는 연습문제이다. 풀이(2273–2334)는 근보다 큰 닫힌구간에서 축소 사상의 정리를 쓴다. 597–627의 예는 2의 제곱근에 뉴턴 방법을 쓴다. 연습문제 1525–1569에는 아크탄젠트의 뉴턴 반복열이 두 값을 오가는 시작점이 나온다. (2)와 같은 발상이다. 1829–1835는 반복 함수의 도함수가 음수일 때 수열이 고정점에 어떻게 다가가는지 묻는다. (4)의 코사인이 그런 경우이다. 이 항목은 오차의 비가 제곱된다는 식으로 증명한다."
  - ref: lebl-basic-analysis
    loc: "2.2절 Facts about limits of sequences, 2.2.3 소절 Recursively defined sequences 의 예 (p.66–67); 7.6절 연습문제 7.6.9 (p.300)"
    checked: original
    note: "(1)의 반복을 2의 제곱근에서 다룬다. 2에서 시작한 수열이 유계이고 단조감소한다는 것으로 수렴을 보이고, 2를 다른 양수로 바꾸는 것은 연습으로 남긴다. 연습문제 7.6.9는 같은 반복이 축소 사상임을 묻는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
뉴턴 반복 함수 $\nu_f$와 뉴턴 반복열은 [[newton-method|뉴턴 방법]]과 [[newton-method-in-rn|여러 변수의 뉴턴 방법]], 반복열은 [[local-convergence-of-fixed-point-iteration|고정점 반복의 국소 수렴]], 적어도 일차, 적어도 이차로 수렴한다는 것은 [[bisection-and-order-of-convergence|이분법과 수렴의 차수]]의 것이다. $\sqrt{a}$는 [[square-root-exists|제곱근]], $\cos$, $\sin$은 [[cosine-and-sine|코사인과 사인]]의 것이다.

1. (**헤론의 방법**) $a > 0$이고 $f$가 양수 전체의 집합 위의 함수 $f(t) = t^2 - a$이면
   $$
   \nu_f(t) = \frac{1}{2}\left(t + \frac{a}{t}\right)
   $$
   이다. 모든 양수 $x_1$에서 시작하는 뉴턴 반복열 $(x_n)$이 정의되고 모든 $n$에서
   $$
   \begin{aligned}
   x_{n+1} - \sqrt{a} &= \frac{(x_n - \sqrt{a})^2}{2x_n}, \\
   \frac{x_n - \sqrt{a}}{x_n + \sqrt{a}} &= \left(\frac{x_1 - \sqrt{a}}{x_1 + \sqrt{a}}\right)^{2^{n-1}}
   \end{aligned}
   $$
   이다. $n \ge 2$이면 $\sqrt{a} \le x_{n+1} \le x_n$이고, $(x_n)$은 $\sqrt{a}$로 적어도 이차로 수렴한다. 이 반복으로 제곱근을 어림하는 것을 **헤론의 방법**(Heron's method) 또는 바빌로니아 방법이라 한다.
2. (두 수 사이를 도는 뉴턴 반복열) $f : \mathbb{R} \to \mathbb{R}$, $f(t) = t^3 - 2t + 2$에 대하여 $\nu_f(0) = 1$, $\nu_f(1) = 0$이다. 또 양수 $\delta$가 있어, $|x_1| \le \delta$인 모든 $x_1$에서 시작하는 뉴턴 반복열 $(x_n)$이 정의되고 $n$번째 항이 $x_{2n-1}$인 수열은 $0$으로, $n$번째 항이 $x_{2n}$인 수열은 $1$로 수렴한다. 따라서 $(x_n)$은 수렴하지 않는다.
3. (변수가 둘인 연립방정식) $F : \mathbb{R}^2 \to \mathbb{R}^2$를 $F(x) = (x_1^2 + x_2 - 7,\ x_1 + x_2^2 - 5)$로 정하고 $z_0 = (2, 2)$, $t^* = \dfrac{5}{4}\left(1 - \dfrac{1}{\sqrt{5}}\right)$로 두자. $t^* < \dfrac{7}{10}$이고, $z_0$에서 시작하는 뉴턴 반복열 $(z_k)_{k \ge 0}$은 정의되며 닫힌 공 $C(z_0, t^*)$에 드는 $F$의 하나뿐인 근 $z^*$로 적어도 이차로 수렴한다. $z_1 = \left(\dfrac{7}{3}, \dfrac{5}{3}\right)$이다.
4. (코사인의 고정점) $\cos p = p$인 실수 $p$는 하나뿐이고 $\dfrac{1}{2} \le p < 1$이다.
   - (i) $0 \le x_1 \le 1$인 모든 $x_1$에서 시작하는 $\cos$의 반복열 $(x_n)$은 $p$로 적어도 일차로 수렴한다. $x_1 \ne p$이면 모든 $n$에서 $x_n \ne p$이고, $n$번째 항이 $\dfrac{x_{n+1} - p}{x_n - p}$인 수열은 $-\sin p$로 수렴하며 $-\sin p \ne 0$이다.
   - (ii) $p \le y_1 \le 1$이면 $h(t) = t - \cos t$의 $y_1$에서 시작하는 뉴턴 반복열 $(y_n)$은 정의되고, 단조감소하며 $p$로 적어도 이차로 수렴한다.
:::

:::english
1. (**Heron's method**) For $a > 0$ and $f(t) = t^2 - a$ on the positive reals, $\nu_f(t) = \frac{1}{2}(t + a/t)$. From every $x_1 > 0$ the Newton iterates are defined, $x_{n+1} - \sqrt{a} = (x_n - \sqrt{a})^2/(2x_n)$ and $\frac{x_n - \sqrt{a}}{x_n + \sqrt{a}} = \bigl(\frac{x_1 - \sqrt{a}}{x_1 + \sqrt{a}}\bigr)^{2^{n-1}}$. They decrease from $n = 2$ on and converge to $\sqrt{a}$ with order at least two.
2. For $f(t) = t^3 - 2t + 2$ we have $\nu_f(0) = 1$ and $\nu_f(1) = 0$. There is $\delta > 0$ such that for $|x_1| \le \delta$ the Newton iterates are defined, $x_{2n-1} \to 0$ and $x_{2n} \to 1$; hence $(x_n)$ diverges.
3. For $F(x) = (x_1^2 + x_2 - 7,\ x_1 + x_2^2 - 5)$ and $z_0 = (2, 2)$, the Newton iterates converge with order at least two to the only root of $F$ in the closed ball about $z_0$ of radius $t^* = \frac{5}{4}(1 - 1/\sqrt{5}) < 7/10$, and $z_1 = (7/3, 5/3)$.
4. There is exactly one real $p$ with $\cos p = p$, and $1/2 \le p < 1$. (i) Iterates of $\cos$ from $0 \le x_1 \le 1$ converge at least linearly to $p$, and if $x_1 \ne p$, then $(x_{n+1} - p)/(x_n - p) \to -\sin p \ne 0$. (ii) The Newton iterates of $h(t) = t - \cos t$ from $p \le y_1 \le 1$ decrease to $p$ with order at least two.
:::

## 직관

(1)은 넓이가 $a$인 직사각형을 정사각형에 가깝게 고쳐 가는 셈으로 볼 수 있습니다. 한 변이 $t$이면 다른 변은 $a/t$이고, 두 변의 평균을 새 변으로 삼습니다. $\sqrt{a}$는 늘 두 변 사이에 있습니다. 뉴턴 방법의 국소 정리는 근 가까이만 보장하지만, 이 함수에서는 오차의 식이 정확히 적히므로 모든 양수에서 수렴한다는 것을 바로 알 수 있습니다.

(2)는 뉴턴 반복열이 근으로 가지 않는 일이 특별한 한 점에서만 일어나는 것이 아님을 보여 줍니다. 두 걸음을 하나로 묶은 함수의 $0$에서의 미분계수가 $0$이라서, $0$과 $1$을 오가는 순환이 가까운 점들을 끌어당깁니다. $f$는 실근을 갖지만($f(-2) = -2$, $f(-1) = 3$이므로 $-2$와 $-1$ 사이에 있습니다) 이 시작점들에서는 찾지 못합니다.

(3)에서는 근을 모르는 채로 $z_0$에서의 셈만으로 근의 존재와 자리를 얻습니다.

(4)는 같은 방정식에 두 방법을 쓴 것입니다. 고정점 반복은 도함수 없이 $\cos$만 되풀이하면 되고, 오차에 매번 $-\sin p$쯤이 곱해집니다. $\sin p$는 약 $0.674$입니다. 뉴턴 방법은 걸음마다 $\cos$과 $\sin$을 하나씩 셈하고 오차가 제곱으로 줄어듭니다.

## 증명

:::idea
(1)은 $x_{n+1} \mp \sqrt{a}$를 셈하면 완전제곱이 나온다는 것이고, (2)는 $\nu_f \circ \nu_f$의 고정점 $0$에 국소 수렴을 쓰는 것입니다. (3)은 $L$과 $b$를 셈해 뉴턴–칸토로비치 정리에 넣습니다.
:::

:::hint
(1)에서 $x_{n+1} + \sqrt{a} = \dfrac{(x_n + \sqrt{a})^2}{2x_n}$이기도 합니다.
:::

:::hint
(3)에서 $DF(y) - DF(x)$의 행렬은 대각행렬이고, 연산자 노름은 프로베니우스 노름 이하입니다.
:::

:::proof
**1의 증명.** $t > 0$이면 $f'(t) = 2t \ne 0$이고 $\nu_f(t) = t - \frac{t^2 - a}{2t} = \frac{1}{2}(t + \frac{a}{t}) > 0$이다. $\nu_f$는 양수 전체의 집합을 자기 안으로 보내므로 반복열이 정의된다. $a = (\sqrt{a})^2$이므로
$$
\begin{aligned}
x_{n+1} \mp \sqrt{a} &= \frac{x_n^2 \mp 2\sqrt{a}\,x_n + a}{2x_n} \\
&= \frac{(x_n \mp \sqrt{a})^2}{2x_n}
\end{aligned}
$$
이다(복호는 같은 순서로 읽는다). 두 식을 나누면 $\rho_n = \frac{x_n - \sqrt{a}}{x_n + \sqrt{a}}$에 대하여 $\rho_{n+1} = \rho_n^2$이고, 귀납으로 $\rho_n = \rho_1^{2^{n-1}}$이다. $x_1 > 0$이므로 $|\rho_1| < 1$이고 $\rho_n$은 $0$으로 수렴한다. $x_n = \sqrt{a}\,\frac{1 + \rho_n}{1 - \rho_n}$이므로 $x_n$은 $\sqrt{a}$로 수렴한다. $n \ge 2$이면 첫째 식에 의해 $x_n \ge \sqrt{a}$이고, $x_n - x_{n+1} = \frac{x_n^2 - a}{2x_n} \ge 0$이다. 또 $n \ge 2$에서 $x_{n+1} - \sqrt{a} \le \frac{1}{2\sqrt{a}}(x_n - \sqrt{a})^2$이므로 적어도 이차로 수렴한다.

**2의 증명.** $f'(t) = 3t^2 - 2$이고 $f(0) = 2$, $f'(0) = -2$, $f(1) = f'(1) = 1$이므로 $\nu_f(0) = 1$, $\nu_f(1) = 0$이다. $f'(t) \ne 0$인 곳에서 $\nu_f(t) = \frac{2t^3 - 2}{3t^2 - 2}$이고, $f'(0)$과 $f'(1)$이 $0$이 아니며 $\nu_f$는 $0$에서 연속이다. 따라서 $0$을 원소로 갖는 열린구간 $I$가 있어 모든 $t \in I$에서 $f'(t) \ne 0$이고 $f'(\nu_f(t)) \ne 0$이다. $g : I \to \mathbb{R}$를 $g(t) = \nu_f(\nu_f(t))$로 정하면 $g(0) = 0$이다. [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]에 의해 $\nu_f'(t) = \frac{f(t)f''(t)}{f'(t)^2}$이고 $f''(0) = 0$이므로 $\nu_f'(0) = 0$이다. [[chain-rule|연쇄 법칙]]에 의해 $g'(0) = \nu_f'(1)\,\nu_f'(0) = 0$이다.

고정점 반복의 국소 수렴의 (2)를 $k = 1/2$로 $g$에 쓰면, 양수 $\delta$가 있어 $|u_1| \le \delta$인 모든 $u_1$에서 시작하는 $g$의 반복열 $(u_n)$이 정의되고 $0$으로 수렴한다. $u_1 = x_1$로 두고 $x_{2n-1} = u_n$, $x_{2n} = \nu_f(u_n)$으로 정하면, $u_n \in I$이므로 모든 항에서 $f'$은 $0$이 아니고 $\nu_f(x_{2n}) = g(u_n) = u_{n+1} = x_{2n+1}$이다. 따라서 $(x_n)$은 뉴턴 반복열이다. $x_{2n-1} = u_n$은 $0$으로 수렴하고, $\nu_f$가 $0$에서 연속이므로 $x_{2n} = \nu_f(u_n)$은 $1$로 수렴한다. 수렴하는 수열의 [[subsequence|부분수열]]은 같은 극한으로 수렴하므로 $(x_n)$은 수렴하지 않는다.

**3의 증명.** $F$의 편도함수는 연속이므로 $F$는 연속미분가능하고, [[jacobian-matrix|야코비 행렬]]은
$$
[DF(x)] = \begin{pmatrix} 2x_1 & 1 \\ 1 & 2x_2 \end{pmatrix}
$$
이다. $z_0 = (2, 2)$에서 이 행렬은 $\begin{pmatrix} 4 & 1 \\ 1 & 4 \end{pmatrix}$이고 역행렬은 $\frac{1}{15}\begin{pmatrix} 4 & -1 \\ -1 & 4 \end{pmatrix}$이다. $A_0 = DF(z_0)^{-1}$로 두면 [[operator-norm|선형사상의 연산자 노름]]의 (5)의 (ii)에 의해 $\lVert A_0 \rVert_{\mathrm{op}} \le \frac{\sqrt{34}}{15} < \frac{2}{5}$이다($34 < 36$이다). $DF(y) - DF(x)$는 $h$를 $(2(y_1 - x_1)h_1,\ 2(y_2 - x_2)h_2)$로 보내고 $|y_i - x_i| \le \lVert y - x \rVert$이므로 그 연산자 노름은 $2\lVert y - x \rVert$ 이하이다. [[operator-norm-properties|연산자 노름의 성질과 선형사상의 공간의 거리]]의 (3)의 (i)에 의해 $L = \frac{4}{5}$로 [[newton-kantorovich-theorem|뉴턴–칸토로비치 정리]]의 (나)가 $\mathbb{R}^2$ 전체에서 성립한다. $F(z_0) = (-1, 1)$이므로 $A_0F(z_0) = \left(-\frac{1}{3}, \frac{1}{3}\right)$이고, 그 노름은 $\frac{\sqrt{2}}{3} < \frac{1}{2}$이다. $b = \frac{1}{2}$로 두면 $2bL = \frac{4}{5} < 1$이고
$$
\frac{1 - \sqrt{1 - 2bL}}{L} = \frac{5}{4}\left(1 - \frac{1}{\sqrt{5}}\right) = t^*
$$
이다. 뉴턴–칸토로비치 정리의 (1), (2), (4)에서 결론이 나온다. $z_1 = z_0 - A_0F(z_0) = \left(\frac{7}{3}, \frac{5}{3}\right)$이다. $t^* < \frac{7}{10}$은 $\frac{1}{\sqrt{5}} > \frac{11}{25}$, 곧 $625 > 605$와 같다.

**4의 증명.** $h(t) = t - \cos t$는 $h(0) = -1 < 0$이고, [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (4)에 의해 $h(1) = 1 - \cos 1 > 0$이다($\cos 1 < 1$은 $0$보다 크고 $1$보다 작은 $t$에서 $\sin t > 0$이라 $\cos$이 $[0, 1]$에서 순감소이기 때문이다). $0 \le t \le 1$이면 $\cos 1 \le \cos t \le 1$이고 $\cos 1 \ge \frac{1}{2}$이므로, $\cos$은 $[0, 1]$을 자기 안으로 보낸다. $[0, 1]$에서 $\cos t > 0$이므로 $\sin$은 순증가이고, $|\cos' t| = \sin t \le \sin 1$이다. $\sin^2 1 = 1 - \cos^2 1 \le \frac{3}{4}$이므로 $\sin 1 < 1$이다. [[contraction-on-intervals|구간 위의 축소 사상]]에 의해 $\cos$은 $[0, 1]$에서 고정점 $p$를 하나 갖고, $[0, 1]$의 어디서 시작하든 반복열이 $p$로 수렴한다. $p = \cos p \ge \frac{1}{2}$이고 $\cos 1 < 1$이므로 $p < 1$이다. $t$가 실수이고 $\cos t = t$이면 $|t| \le 1$이다. $-1 \le t < 0$이면 $\cos t = \cos(-t) > 0 > t$이므로 $t \in [0, 1]$이고 $t = p$이다.

(i) [[mean-value-theorem|평균값 정리]]에 의해 $|x_{n+1} - p| \le \sin 1 \cdot |x_n - p|$이므로 적어도 일차로 수렴한다. $\cos$은 $[0, 1]$에서 단사이므로 $x_n \ne p$이면 $x_{n+1} \ne p$이고, 귀납으로 모든 항이 $p$와 다르다. 고정점 반복의 국소 수렴의 (2)의 (iii)에 의해 비는 $\cos' p = -\sin p$로 수렴한다. $0 < p < 1$이므로 $\sin p > 0$이다.

(ii) $h'(t) = 1 + \sin t$는 $[p, 1]$에서 양수이고 단조증가이며 $h(p) = 0$이다. 뉴턴 방법의 (3)에 의해 반복열이 정의되고 단조감소하며 $p$로 수렴한다. $h$는 두 번 미분가능하고 $h''(t) = \cos t$는 연속이며 $h'(p) \ne 0$이므로, 어느 번호부터 항이 뉴턴 방법의 (2)의 $J$에 들고 적어도 이차로 수렴한다.
:::

## 예시와 반례

:::example[3의 제곱근을 1과 10에서 시작하기]
$a = 3$, $x_1 = 1$이면 $x_2 = 2$, $x_3 = 7/4$, $x_4 = 97/56$입니다. $x_4 - \sqrt{3}$은 약 $0.000092$이고 $x_5 - \sqrt{3}$은 약 $2.4 \times 10^{-9}$입니다. $x_1 = 10$이면 $5.15$, $2.866$, $1.956$, $1.745$로 처음에는 반쯤씩 줄고, $x_6 - \sqrt{3}$은 약 $4.7 \times 10^{-5}$, $x_7 - \sqrt{3}$은 약 $6.5 \times 10^{-10}$입니다. 근에서 멀 때는 $x_{n+1}$이 $x_n/2$에 가깝고, 가까워진 뒤에 제곱으로 줄어드는 모습입니다.
:::

:::example[코사인의 고정점을 두 방법으로]
$x_1 = y_1 = 1$에서 시작합니다. 고정점 반복은 $x_2 = 0.5403$, $x_3 = 0.8576$, $x_4 = 0.6543$으로 $p = 0.739085\dots$의 양쪽을 오가며, 오차가 처음 $10^{-6}$ 이하가 되는 것은 $x_{33}$입니다. 뉴턴 방법은 $y_2 = 0.750364$, $y_3 = 0.739113$이고 $y_4 - p$는 약 $1.7 \times 10^{-10}$입니다. $[0, 1]$에서 이분법을 쓰면 오차가 $10^{-6}$ 이하임이 보장되는 것은 $20$번째 가운데 점입니다.
:::

:::counterexample[근이 하나인데도 돌고 도는 뉴턴 반복열]
(2)의 $f$에서 $x_1 = 0.1$이면 $x_2 = 1.0142$, $x_3 = 0.0797$, $x_4 = 1.0091$, $x_5 = 0.0522$로 $0$과 $1$에 번갈아 다가갑니다. $x_1 = -1$이면 $-4$, $-2.826$, $-2.147$, $-1.842$, $-1.773$을 거쳐 하나뿐인 실근 $-1.76929\dots$로 수렴합니다. 이웃한 항의 차가 작아지지 않으면 극한을 기대할 수 없다는 것은 셈하는 도중에 알 수 있습니다.
:::

## 확인 질문

:::check[음수에서 시작한 헤론의 방법]
$\nu(t) = \frac{1}{2}(t + \frac{a}{t})$를 $t < 0$에서 쓰면 반복열은 어디로 가나요?

---

$\nu(-t) = -\nu(t)$이므로 $x_1 < 0$에서 시작한 반복열은 $-x_1$에서 시작한 반복열의 부호를 바꾼 것입니다. (1)에 의해 $-\sqrt{a}$로 수렴합니다. $t = 0$에서는 $\nu$가 정의되지 않습니다.
:::

:::check[연립방정식의 근의 자리]
(3)의 근 $z^*$의 두 좌표가 모두 $1.3$보다 크고 $2.7$보다 작음을 설명하고, (3)을 써서 $\lVert z^* - z_1 \rVert$를 어림하세요. $t_1 = b = \frac{1}{2}$입니다.

---

$\lVert z^* - z_0 \rVert \le t^* < 0.7$이고 좌표의 차는 거리 이하이므로 두 좌표는 $2$와의 차가 $0.7$보다 작습니다. 뉴턴–칸토로비치 정리의 (3)에 의해 $\lVert z^* - z_1 \rVert \le t^* - t_1 < 0.7 - 0.5 = 0.2$입니다. 셈해 보면 $z^*$는 약 $(2.3155, 1.6384)$이고 실제 거리는 약 $0.033$입니다.
:::
