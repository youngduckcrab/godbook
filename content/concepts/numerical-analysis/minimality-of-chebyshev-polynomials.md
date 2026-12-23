---
title: 체비쇼프 다항식의 극값 성질
title_en: Extremal Properties of Chebyshev Polynomials
aliases: [체비쇼프 마디, 최고차계수가 1인 다항식의 최소 크기, 구간 밖에서의 다항식의 크기, Chebyshev nodes, minimality of Chebyshev polynomials, extremal property of Chebyshev polynomials]
kind: theorem
field: numerical-analysis
msc: ["41A50", "41A10", "26C05"]
level: undergrad
summary: 최고차계수가 1인 다항함수가 닫힌구간에서 가질 수 있는 가장 작은 크기를 체비쇼프 다항식으로 구하고, 그 근을 옮긴 체비쇼프 마디, 구간에서 유계인 다항함수가 구간 밖에서 가질 수 있는 크기, 0 에서 값이 1 인 다항함수가 양수 구간에서 얼마나 작아질 수 있는지를 증명한다.
requires: [chebyshev-polynomials, polynomial-function, product-of-polynomial-functions, coefficients-of-polynomial-function, roots-of-polynomial-function, finite-sums-of-functions, intermediate-value-theorem, extreme-value-theorem, continuous-function, power-of-a-real-number, absolute-value, order-properties-of-reals, square-root-exists, interval, cosine-and-sine, definition-of-pi]
proof: full
sources:
  - ref: vaes-numerical-analysis
    loc: "Interpolation at Chebyshev nodes, notes/mainmatter/interpolation_approximation.typ:500–606; Chebyshev polynomials, notes/mainmatter/chebyshev.typ:176–200, 227–251; The conjugate gradient method, notes/mainmatter/linear_equations/linear_iterative.typ:1178–1207"
    checked: original
    note: "(1)은 500–533행의 정리와 증명, (2)와 (3)은 570–606행의 따름정리와 그 증명의 일차 변환이다. 출처의 따름정리는 구간 안의 서로 다른 마디에서 진술하고, 이 항목은 겹치거나 구간 밖에 있는 수도 허락한다. chebyshev.typ:176–200 의 연습문제와 풀이가 M = 1 인 (4)(i)이고, 227–251행의 연습문제와 풀이가 (5)의 (i), (ii)이다. 출처의 기호는 T_n 이다. linear_iterative.typ:1178–1207 은 (5)를 켤레기울기법의 오차에 쓰고, (5)(iii)과 같은 어림을 증명 안에서 얻는다."
  - ref: dionne-numerical-analysis
    loc: "Chebyshev Polynomials, approx_funct_B.tex:176–295; How to reduce the Degree of an Interpolating Polynomial, approx_funct_B.tex:297–318; Newton Interpolation, interpolation_A.tex:723–773; Exercises, diff_int.tex:4496–4564"
    checked: original
    note: "200–232행의 명제가 (1)이다. 출처는 약한 부등식을 가정하고 차가 영함수라고 결론지으며, 이 항목은 귀류로 부등식만 보인다. 239–263행은 [−1, 1] 에서 (3)을 말하고 마디를 Chebyshev points 라 부른다. 265–295행의 명제는 이 마디에서 보간한 오차의 상계이고, 297–318행은 최고차항을 체비쇼프 다항식으로 지워 차수를 하나 낮출 때의 오차를 적는다. interpolation_A.tex:723–773 은 [a, b] 로 옮긴 마디를 적고, diff_int.tex:4496–4564 의 연습문제는 (1)의 다항식의 근을 구적의 마디로 쓴다."
  - ref: sachdeva-vishnoi-approximation-theory
    loc: "2.2 Chebyshev Polynomials, Theorem 2.6 (p.7), Proposition 2.7 (p.8)"
    checked: original
    note: "Theorem 2.6 은 t^d 를 d − 1 차 이하의 다항식으로 근사하는 오차의 하한이 2 의 d − 1 제곱의 역수라는 것이고, (1)과 같은 내용이다. 출처는 부호가 번갈아 나는 점의 정리(Theorem 2.2)로 보인다. Proposition 2.7 은 |y| > 1 에서의 (4)(i)이고 증명의 길이 같다."
  - ref: rubin-chebyshev-polynomials
    loc: "2.2 Orthogonality and alternation, Theorem 2.6 과 그 뒤의 글 (p.10–11)"
    checked: original
    note: "p.11 은 [−1, 1] 에서 최고차계수가 1 인 n 차 다항식 가운데 최댓값이 가장 작은 것이 2 의 1 − n 제곱과 cos nθ 의 곱이라는 것을 교대점의 정리(Theorem 2.6)에서 얻는다. (1)과 같은 내용이다."
  - ref: mathlib4-numerical-analysis
    loc: "leadingCoeff_le_of_forall_abs_le_one, Mathlib/Analysis/SpecialFunctions/Trigonometric/Chebyshev/Extremal.lean:202; leadingCoeff_eq_iff_of_forall_abs_le_one, 같은 파일:221"
    checked: original
    note: "[−1, 1] 에서 절댓값이 1 이하인 n 차 이하의 다항식의 최고차계수는 2 의 n − 1 제곱 이하라는 꼴로 (1)이 있다. 출처는 마디에서의 값의 합으로 보인다. 등호의 결정(221행)은 이 항목에 싣지 않았다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\operatorname{Cheb}_n$은 [[chebyshev-polynomials|체비쇼프 다항식]]의 것이고, 다항함수와 $\mathcal{P}_n$은 [[polynomial-function|다항함수]], 차수와 최고차계수는 [[coefficients-of-polynomial-function|다항함수의 계수와 차수]]의 것이다. $\max_{c \le x \le d} |p(x)|$는 닫힌구간 $[c, d]$에서 $|p(x)|$의 최댓값이다. 다항함수는 연속이므로 이 최댓값이 있다([[extreme-value-theorem|최대·최소 정리]]). 제곱근은 [[square-root-exists|제곱근의 존재]]의 것이고, $y \ne 0$일 때 $y^{-n}$은 $(y^{-1})^n$을 뜻한다. $\cos$과 $\pi$는 [[cosine-and-sine|코사인과 사인]]과 [[definition-of-pi|원주율]]의 것이다. 아래에서 $a < b$는 실수이고
$$
\psi(x) = \frac{2x - a - b}{b - a}
$$
이다. $\psi$는 $[a, b]$를 $[-1, 1]$로 옮기는 일차함수이다.

1. ($[-1, 1]$에서 가장 작은 크기) $n \ge 1$이고 $p$가 차수가 $n$이고 최고차계수가 $1$인 다항함수이면
   $$
   \max_{-1 \le x \le 1} |p(x)| \ge \frac{1}{2^{n-1}}
   $$
   이다. $2^{-(n-1)}\operatorname{Cheb}_n$은 차수가 $n$이고 최고차계수가 $1$이며 여기서 등호를 이룬다.
2. ($[a, b]$에서 가장 작은 크기) $n \ge 1$이고 $p$가 차수가 $n$이고 최고차계수가 $1$인 다항함수이면
   $$
   \max_{a \le x \le b} |p(x)| \ge 2\Bigl(\frac{b - a}{4}\Bigr)^n
   $$
   이다. $x$에서의 값이 $2\bigl(\tfrac{b - a}{4}\bigr)^n \operatorname{Cheb}_n(\psi(x))$인 함수는 차수가 $n$이고 최고차계수가 $1$인 다항함수이며 여기서 등호를 이룬다.
3. (**체비쇼프 마디**) $n \ge 0$이라 하고 $0 \le j \le n$인 정수 $j$에 대하여
   $$
   \begin{aligned}
   x_j &= \frac{a + b}{2} \\
   &\quad + \frac{b - a}{2}\cos\frac{(2j + 1)\pi}{2n + 2}
   \end{aligned}
   $$
   로 두자. 이 $n + 1$개의 수를 $[a, b]$의 **체비쇼프 마디**(Chebyshev nodes)라 한다.
   - (i) $a < x_n < \cdots < x_0 < b$이고 모든 실수 $x$에서
     $$
     \begin{aligned}
     &(x - x_0) \cdots (x - x_n) \\
     &\quad = 2\Bigl(\frac{b - a}{4}\Bigr)^{n+1} \\
     &\qquad \cdot \operatorname{Cheb}_{n+1}(\psi(x))
     \end{aligned}
     $$
     이다. 따라서
     $$
     \begin{aligned}
     &\max_{a \le x \le b} |(x - x_0) \cdots (x - x_n)| \\
     &\quad = 2\Bigl(\frac{b - a}{4}\Bigr)^{n+1}
     \end{aligned}
     $$
     이다.
   - (ii) 실수 $y_0, \dots, y_n$을 어떻게 잡아도
     $$
     \begin{aligned}
     &\max_{a \le x \le b} |(x - y_0) \cdots (x - y_n)| \\
     &\quad \ge 2\Bigl(\frac{b - a}{4}\Bigr)^{n+1}
     \end{aligned}
     $$
     이다. $y_j$ 가운데 같은 것이 있거나 $[a, b]$ 밖에 있는 것이 있어도 된다.
4. (구간 밖에서의 크기) $n \ge 0$이고 $p \in \mathcal{P}_n$이며 $M \ge 0$이 실수라 하자.
   - (i) $-1 \le x \le 1$인 모든 $x$에서 $|p(x)| \le M$이면, $|x| \ge 1$인 모든 실수 $x$에서 $|p(x)| \le M\,|\operatorname{Cheb}_n(x)|$이다.
   - (ii) $a \le x \le b$인 모든 $x$에서 $|p(x)| \le M$이면, $x \le a$이거나 $b \le x$인 모든 실수 $x$에서 $|p(x)| \le M\,|\operatorname{Cheb}_n(\psi(x))|$이다.
5. ($0$에서 값이 $1$인 다항함수) $0 < a < b$이고 $k \ge 0$이 정수라 하고
   $$
   \xi = \frac{b + a}{b - a}, \qquad \rho = \frac{\sqrt{b} + \sqrt{a}}{\sqrt{b} - \sqrt{a}}
   $$
   로 두자. 그러면 $1 < \xi$이고 $1 < \rho$이다.
   - (i) $q \in \mathcal{P}_k$이고 $q(0) = 1$이면
     $$
     \max_{a \le x \le b} |q(x)| \ge \frac{1}{\operatorname{Cheb}_k(\xi)}
     $$
     이다.
   - (ii) $q_*(x) = \operatorname{Cheb}_k(-\psi(x)) / \operatorname{Cheb}_k(\xi)$로 정한 함수 $q_*$는 $\mathcal{P}_k$에 들고 $q_*(0) = 1$이며, (i)에서 등호를 이룬다.
   - (iii) $\operatorname{Cheb}_k(\xi) = \tfrac{1}{2}(\rho^k + \rho^{-k}) \ge \tfrac{1}{2}\rho^k$이다. 따라서
     $$
     \begin{aligned}
     &\max_{a \le x \le b} |q_*(x)| \\
     &\quad \le 2\Bigl(\frac{\sqrt{b} - \sqrt{a}}{\sqrt{b} + \sqrt{a}}\Bigr)^k
     \end{aligned}
     $$
     이다.
:::

:::english
$\operatorname{Cheb}_n$ is that of the entry on Chebyshev polynomials; polynomial functions and $\mathcal{P}_n$ are those of the entry on polynomial functions, and degree and leading coefficient those of the entry on coefficients and degree. $\max_{c \le x \le d} |p(x)|$ is the maximum of $|p(x)|$ on the closed interval $[c, d]$. It exists because polynomial functions are continuous (extreme value theorem). Square roots are those of the entry on the existence of square roots, and for $y \ne 0$ we write $y^{-n}$ for $(y^{-1})^n$. $\cos$ and $\pi$ are those of the entries on cosine and sine and on pi. Below, $a < b$ are real numbers and
$$
\psi(x) = \frac{2x - a - b}{b - a}.
$$
The linear function $\psi$ carries $[a, b]$ onto $[-1, 1]$.

1. (Smallest size on $[-1, 1]$) If $n \ge 1$ and $p$ is a polynomial function of degree $n$ with leading coefficient $1$, then
   $$
   \max_{-1 \le x \le 1} |p(x)| \ge \frac{1}{2^{n-1}}.
   $$
   The function $2^{-(n-1)}\operatorname{Cheb}_n$ has degree $n$ and leading coefficient $1$ and attains equality here.
2. (Smallest size on $[a, b]$) If $n \ge 1$ and $p$ is a polynomial function of degree $n$ with leading coefficient $1$, then
   $$
   \max_{a \le x \le b} |p(x)| \ge 2\Bigl(\frac{b - a}{4}\Bigr)^n.
   $$
   The function whose value at $x$ is $2\bigl(\tfrac{b - a}{4}\bigr)^n \operatorname{Cheb}_n(\psi(x))$ is a polynomial function of degree $n$ with leading coefficient $1$ and attains equality here.
3. (**Chebyshev nodes**) Let $n \ge 0$ and for integers $0 \le j \le n$ put
   $$
   \begin{aligned}
   x_j &= \frac{a + b}{2} \\
   &\quad + \frac{b - a}{2}\cos\frac{(2j + 1)\pi}{2n + 2}.
   \end{aligned}
   $$
   These $n + 1$ numbers are called the **Chebyshev nodes** of $[a, b]$.
   - (i) We have $a < x_n < \cdots < x_0 < b$, and for every real $x$
     $$
     \begin{aligned}
     &(x - x_0) \cdots (x - x_n) \\
     &\quad = 2\Bigl(\frac{b - a}{4}\Bigr)^{n+1} \\
     &\qquad \cdot \operatorname{Cheb}_{n+1}(\psi(x)).
     \end{aligned}
     $$
     Hence
     $$
     \begin{aligned}
     &\max_{a \le x \le b} |(x - x_0) \cdots (x - x_n)| \\
     &\quad = 2\Bigl(\frac{b - a}{4}\Bigr)^{n+1}.
     \end{aligned}
     $$
   - (ii) For any real numbers $y_0, \dots, y_n$,
     $$
     \begin{aligned}
     &\max_{a \le x \le b} |(x - y_0) \cdots (x - y_n)| \\
     &\quad \ge 2\Bigl(\frac{b - a}{4}\Bigr)^{n+1}.
     \end{aligned}
     $$
     Some of the $y_j$ may coincide, and some may lie outside $[a, b]$.
4. (Size outside the interval) Let $n \ge 0$, let $p \in \mathcal{P}_n$, and let $M \ge 0$ be a real number.
   - (i) If $|p(x)| \le M$ for all $x$ with $-1 \le x \le 1$, then $|p(x)| \le M\,|\operatorname{Cheb}_n(x)|$ for all real $x$ with $|x| \ge 1$.
   - (ii) If $|p(x)| \le M$ for all $x$ with $a \le x \le b$, then $|p(x)| \le M\,|\operatorname{Cheb}_n(\psi(x))|$ for all real $x$ with $x \le a$ or $b \le x$.
5. (Polynomial functions with value $1$ at $0$) Let $0 < a < b$, let $k \ge 0$ be an integer, and put
   $$
   \xi = \frac{b + a}{b - a}, \qquad \rho = \frac{\sqrt{b} + \sqrt{a}}{\sqrt{b} - \sqrt{a}}.
   $$
   Then $1 < \xi$ and $1 < \rho$.
   - (i) If $q \in \mathcal{P}_k$ and $q(0) = 1$, then
     $$
     \max_{a \le x \le b} |q(x)| \ge \frac{1}{\operatorname{Cheb}_k(\xi)}.
     $$
   - (ii) The function $q_*$ defined by $q_*(x) = \operatorname{Cheb}_k(-\psi(x)) / \operatorname{Cheb}_k(\xi)$ lies in $\mathcal{P}_k$, satisfies $q_*(0) = 1$, and attains equality in (i).
   - (iii) $\operatorname{Cheb}_k(\xi) = \tfrac{1}{2}(\rho^k + \rho^{-k}) \ge \tfrac{1}{2}\rho^k$. Hence
     $$
     \begin{aligned}
     &\max_{a \le x \le b} |q_*(x)| \\
     &\quad \le 2\Bigl(\frac{\sqrt{b} - \sqrt{a}}{\sqrt{b} + \sqrt{a}}\Bigr)^k.
     \end{aligned}
     $$
:::

## 직관

최고차계수가 $1$로 묶여 있으면 다항함수를 한 구간에서 얼마든지 작게 만들 수는 없습니다. 어디까지 작아질 수 있을까요? 답은 물결의 높이가 모두 같은 다항함수, 곧 체비쇼프 다항식을 줄여 놓은 것입니다.

까닭은 근의 개수에 있습니다. $\operatorname{Cheb}_n$의 그래프는 $[-1, 1]$에서 높이가 같은 꼭대기와 바닥을 $n + 1$번 번갈아 찍습니다. 더 작은 다항함수 $p$가 있다면 그 그래프는 꼭대기에서는 아래로, 바닥에서는 위로 지나가야 하므로 두 그래프가 $n$번 만납니다. 그런데 두 함수는 최고차계수가 같아서 차의 차수가 $n - 1$ 이하이고, 그런 함수는 근을 $n$개 가질 수 없습니다.

(4)도 같은 셈입니다. 구간에서 작은 다항함수가 밖의 한 점에서 체비쇼프 다항식보다 크다면, 그 점에서 값이 같도록 줄인 함수는 구간 안에서 $n$번, 그 점에서 한 번 더 $\operatorname{Cheb}_n$과 만나게 됩니다.

(5)는 $0$에서 값을 $1$로 묶어 두고 양수의 구간 $[a, b]$에서 되도록 작아지려는 다항함수의 이야기입니다. $b/a$가 $1$에 가까우면 빨리 작아질 수 있고, $b/a$가 크면 천천히만 작아집니다. 그 빠르기를 정하는 수가 $\rho$입니다.

## 증명

:::idea
(1)과 (4)(i)은 $\operatorname{Cheb}_n$에서 어떤 다항함수를 뺀 차가 점 $\eta_0, \dots, \eta_n$에서 부호를 번갈아 갖게 하고, 사잇값 정리로 근을 너무 많이 만들어 모순을 얻는다. 나머지는 일차함수로 구간을 옮겨 얻는다.
:::

:::hint
$|p|$의 최댓값이 $2^{-(n-1)}$보다 작다고 하면 $2^{-(n-1)}\operatorname{Cheb}_n - p$의 $\eta_j$에서의 부호는 무엇인가? 이 차의 차수는 얼마 이하인가?
:::

:::hint
(4)(i)에서 구간 밖의 점 $u$에서 $|p(u)|$가 너무 크다고 하고, $u$에서 $\operatorname{Cheb}_n$과 값이 같아지게 $p$에 상수를 곱해 보라. 그 상수의 절댓값과 $M$의 곱은 $1$보다 작은가?
:::

:::hint
(5)는 $[a, b]$를 $[-1, 1]$로 옮겼을 때 $0$이 어디로 가는지 보고 (4)를 쓴다.
:::

:::proof
다항함수는 연속함수이다([[finite-sums-of-functions|함수의 유한 합]]의 (7)(i)).

**(가) 부호가 번갈면 근이 있다.** $n \ge 1$이고 $\eta_0 > \eta_1 > \cdots > \eta_n$을 [[chebyshev-polynomials|체비쇼프 다항식]]의 (4)의 점이라 하자. $r$이 다항함수이고 $0 \le j \le n$인 모든 $j$에서 $(-1)^j r(\eta_j) > 0$이면, $r$은 $(-1, 1)$에 서로 다른 근을 $n$개 갖는다. 이웃한 $\eta_{j+1}$과 $\eta_j$에서 $r$의 부호가 다르므로 [[intermediate-value-theorem|사잇값 정리]]의 (3)에 의해 열린구간 $(\eta_{j+1}, \eta_j)$마다 근이 있고($0 \le j \le n - 1$), 이 $n$개의 열린구간은 $(-1, 1)$에 들고 서로 겹치지 않기 때문이다.

**(나) 일차함수와의 합성.** $m \ne 0$과 $c$가 실수이고 $p$가 다항함수이면, $x$에서의 값이 $p(mx + c)$인 함수 $\hat p$는 다항함수이고, $p \in \mathcal{P}_n$이면 $\hat p \in \mathcal{P}_n$이다. $p$의 차수가 $n$이고 최고차계수가 $\alpha$이면 $\hat p$의 차수는 $n$이고 최고차계수는 $\alpha m^n$이다. $x$에서의 값이 $(mx + c)^k$인 함수는 $m^k(t + c/m)^k$이고, [[coefficients-of-polynomial-function|다항함수의 계수와 차수]]의 (8)과 (6)(i)에 의해 차수가 $k$이고 최고차계수가 $m^k$이다. $p = a_0t^0 + \cdots + a_nt^n$에 이것을 넣으면 $\hat p$는 $\mathcal{P}_n$의 원소들의 일차결합이고, 차수가 $n$인 항은 $k = n$에서만 나온다.

**(1).** $E = 1/2^{n-1}$이라 하자. 체비쇼프 다항식의 (2)(i)에 의해 $E\operatorname{Cheb}_n$은 차수가 $n$이고 최고차계수가 $1$이며, (4)에 의해 $[-1, 1]$에서 절댓값의 최댓값은 $E$이다. 이제 $\max_{-1 \le x \le 1}|p(x)| < E$라고 가정하고 $r = E\operatorname{Cheb}_n - p$로 두자. 두 함수의 $t^n$의 계수가 모두 $1$이므로 $r \in \mathcal{P}_{n-1}$이다. $r(\eta_j) = (-1)^jE - p(\eta_j)$이고 $|p(\eta_j)| < E$이므로 $(-1)^jr(\eta_j) > 0$이다. (가)에 의해 $r$은 서로 다른 근을 $n$개 가지므로 [[roots-of-polynomial-function|다항함수의 근의 개수]]의 (2)에 의해 영함수이다. 이것은 $r(\eta_0) > 0$과 어긋난다.

**(2).** $\varphi(y) = \tfrac{a+b}{2} + \tfrac{b-a}{2}y$로 두면 $\varphi$는 $[-1, 1]$을 $[a, b]$로 옮기는 전단사이고 $\psi(\varphi(y)) = y$이다. (나)에 의해 $y$에서의 값이 $\bigl(\tfrac{2}{b-a}\bigr)^np(\varphi(y))$인 함수는 차수가 $n$이고 최고차계수가 $1$이다. (1)에 의해
$$
\begin{aligned}
\max_{a \le x \le b}|p(x)| &= \max_{-1 \le y \le 1}|p(\varphi(y))| \\
&\ge \Bigl(\frac{b-a}{2}\Bigr)^n\frac{1}{2^{n-1}} \\
&= 2\Bigl(\frac{b-a}{4}\Bigr)^n
\end{aligned}
$$
이다. $\operatorname{Cheb}_n(\psi(x))$를 값으로 갖는 함수의 최고차계수는 (나)에 의해 $2^{n-1}\bigl(\tfrac{2}{b-a}\bigr)^n = \tfrac{1}{2}\bigl(\tfrac{4}{b-a}\bigr)^n$이므로, 여기에 $2\bigl(\tfrac{b-a}{4}\bigr)^n$을 곱하면 최고차계수가 $1$이다. $[a, b]$에서 $|\operatorname{Cheb}_n(\psi(x))|$의 최댓값은 $1$이므로 등호가 성립한다.

**(3).** (i) 체비쇼프 다항식의 (3)을 $n + 1$에 쓰면 $\operatorname{Cheb}_{n+1}$의 근은 $z_{j+1} = \cos\tfrac{(2j+1)\pi}{2(n+1)}$이고($0 \le j \le n$) $-1 < z_{n+1} < \cdots < z_1 < 1$이다. $x_j = \varphi(z_{j+1})$이고 $\varphi$는 순증가하므로 $a < x_n < \cdots < x_0 < b$이다. $\psi(x) - z_{j+1} = \tfrac{2}{b-a}(x - x_j)$이므로 같은 (3)의 인수분해에서
$$
\begin{aligned}
&\operatorname{Cheb}_{n+1}(\psi(x)) \\
&\quad = 2^n\Bigl(\frac{2}{b-a}\Bigr)^{n+1} \\
&\qquad\quad \cdot (x - x_0)\cdots(x - x_n)
\end{aligned}
$$
이고, $2^n\bigl(\tfrac{2}{b-a}\bigr)^{n+1} = \tfrac{1}{2}\bigl(\tfrac{4}{b-a}\bigr)^{n+1}$이다. 최댓값은 (2)의 끝에서 본 것과 같다. (ii) $(t - y_0)\cdots(t - y_n)$은 다항함수의 계수와 차수의 (8)에 의해 차수가 $n + 1$이고 최고차계수가 $1$이므로 (2)가 결론이다.

**(4).** (i) $n = 0$이면 $p$와 $\operatorname{Cheb}_0$이 상수함수이고, $|p(x)| = |p(1)| \le M$이다. $n \ge 1$이라 하고, $|u| \ge 1$이고 $|p(u)| > M|\operatorname{Cheb}_n(u)|$인 실수 $u$가 있다고 가정하자. 그러면 $p(u) \ne 0$이다. $c = \operatorname{Cheb}_n(u)/p(u)$로 두면 $|c|M < 1$이고, 따라서 $[-1, 1]$에서 $|c\,p(x)| \le |c|M < 1$이다. $r = \operatorname{Cheb}_n - c\,p \in \mathcal{P}_n$은 $(-1)^jr(\eta_j) = 1 - (-1)^jc\,p(\eta_j) > 0$을 만족하므로 (가)에 의해 $(-1, 1)$에 서로 다른 근을 $n$개 갖는다. 또 $r(u) = 0$이고 $u \notin (-1, 1)$이다. 그러므로 $r$은 서로 다른 근을 $n + 1$개 갖고 영함수이다. 이것은 $r(\eta_0) > 0$과 어긋난다.

(ii) (나)에 의해 $y$에서의 값이 $p(\varphi(y))$인 함수는 $\mathcal{P}_n$에 들고 $[-1, 1]$에서 절댓값이 $M$ 이하이다. $x \le a$이거나 $b \le x$이면 $|\psi(x)| \ge 1$이고 $\varphi(\psi(x)) = x$이므로 (i)이 결론이다.

**(5).** $0 < a < b$이므로 $b + a > b - a > 0$이고 $\sqrt{b} > \sqrt{a} > 0$이다. 따라서 $1 < \xi$이고 $1 < \rho$이다. 체비쇼프 다항식의 (5)(iv)에 의해 $\operatorname{Cheb}_k(\xi) \ge 1$이다. 또 $\psi(0) = -\xi$이다.

(i) $M = \max_{a \le x \le b}|q(x)|$로 두고 (4)(ii)를 $x = 0 < a$에 쓰면
$$
\begin{aligned}
1 = |q(0)| &\le M\,|\operatorname{Cheb}_k(-\xi)| \\
&= M\operatorname{Cheb}_k(\xi)
\end{aligned}
$$
이다. 마지막 등식은 체비쇼프 다항식의 (2)(ii)이다.

(ii) (나)에 의해 $q_* \in \mathcal{P}_k$이고, $-\psi(0) = \xi$이므로 $q_*(0) = 1$이다. $x$가 $[a, b]$를 움직이면 $-\psi(x)$는 $[-1, 1]$ 전체를 움직인다. 체비쇼프 다항식의 (4)와 (2)(iii)에 의해 $[-1, 1]$에서 $|\operatorname{Cheb}_k|$의 최댓값은 $1$이므로 $|q_*|$의 최댓값은 $1/\operatorname{Cheb}_k(\xi)$이다.

(iii) $(\sqrt{b} - \sqrt{a})(\sqrt{b} + \sqrt{a}) = b - a$이므로
$$
\begin{aligned}
&\frac{\rho + \rho^{-1}}{2} \\
&\quad = \frac{(\sqrt{b} + \sqrt{a})^2 + (\sqrt{b} - \sqrt{a})^2}{2(b - a)} \\
&\quad = \frac{b + a}{b - a} = \xi
\end{aligned}
$$
이다. 체비쇼프 다항식의 (5)(i)이 첫 등식이고, $\rho^{-k} > 0$이므로 부등식을 얻는다. (ii)와 합치면 마지막 결론이다.
:::

## 예시와 반례

:::example[구간 [0, 1] 위의 이차함수]
(2)에서 $a = 0$, $b = 1$, $n = 2$이면 하한은 $2 \cdot (1/4)^2 = 1/8$입니다. 등호를 이루는 함수는 $\tfrac{1}{8}\operatorname{Cheb}_2(2x - 1) = x^2 - x + \tfrac{1}{8}$입니다. 이 함수의 값은 $0$과 $1$에서 $1/8$이고 $1/2$에서 $-1/8$입니다.
:::

:::example[구간 [1, 9]에서 작아지는 다항함수]
(5)에서 $a = 1$, $b = 9$이면 $\xi = 10/8 = 5/4$이고 $\rho = (3 + 1)/(3 - 1) = 2$입니다. $k = 3$이면 $\operatorname{Cheb}_3(5/4) = \tfrac{1}{2}(8 + \tfrac{1}{8}) = 65/16$이므로, $0$에서 값이 $1$인 $\mathcal{P}_3$의 원소는 $[1, 9]$에서 절댓값의 최댓값이 $16/65$ 이상입니다. (iii)의 위 어림은 $2 \cdot 2^{-3} = 1/4$이고 $16/65$보다 조금 큽니다.
:::

:::example[같은 간격의 점과 체비쇼프 마디]
$[-1, 1]$에서 점 $-1$, $0$, $1$을 쓰면 $|(x+1)x(x-1)| = |x^3 - x|$의 최댓값은 $x = 1/\sqrt{3}$에서 $2/(3\sqrt{3})$이고 약 $0.385$입니다. $n = 2$인 체비쇼프 마디 $\sqrt{3}/2$, $0$, $-\sqrt{3}/2$를 쓰면 $|x^3 - \tfrac{3}{4}x|$의 최댓값은 $1/4$입니다.
:::

:::counterexample[차수가 더 큰 함수에 (4)를 쓴 경우]
$p(x) = 2x^2 - 1$은 $[-1, 1]$에서 절댓값이 $1$ 이하입니다. $p$를 $n = 1$인 (4)(i)에 넣을 수 있다면 $|p(2)| \le \operatorname{Cheb}_1(2) = 2$여야 하지만 $p(2) = 7$입니다. $p \notin \mathcal{P}_1$이므로 (4)의 가정이 깨집니다. $n = 2$로 쓰면 $7 \le \operatorname{Cheb}_2(2) = 7$로 맞습니다.
:::

:::counterexample[최고차계수를 묶지 않은 경우]
$p = 10^{-6}t^2$은 차수가 $2$이지만 $[-1, 1]$에서 절댓값의 최댓값이 $10^{-6}$입니다. (1)의 하한 $1/2$보다 훨씬 작습니다. (1)은 최고차계수가 $1$일 때의 말입니다.
:::

## 확인 질문

:::check[구간에서 1 이하인 이차함수의 계수]
$p(x) = \alpha x^2 + \beta x + \gamma$가 $[-1, 1]$에서 $|p(x)| \le 1$을 만족하면 $|\alpha|$는 얼마까지 커질 수 있나요?

$\alpha \ne 0$이면 $p/\alpha$는 최고차계수가 $1$이므로 (1)에 의해 $[-1, 1]$에서 절댓값의 최댓값이 $1/2$ 이상입니다. 그 최댓값은 $1/|\alpha|$ 이하이므로 $|\alpha| \le 2$입니다. $\operatorname{Cheb}_2 = 2t^2 - t^0$이 $2$를 이룹니다.
:::

:::check[마디가 하나일 때]
$n = 0$이면 (3)은 무엇을 말하나요?

$\cos(\pi/2) = 0$이므로 체비쇼프 마디는 가운데 점 $x_0 = (a + b)/2$ 하나이고, $|x - x_0|$의 $[a, b]$에서의 최댓값은 $2 \cdot (b - a)/4 = (b - a)/2$입니다. 다른 점 $y_0$을 쓰면 먼 쪽 끝점까지의 거리가 $(b - a)/2$ 이상이라는 것이 (ii)입니다.
:::

:::check[0이 구간 안에 있을 때]
(5)에서 $0 < a$를 빼고 $a < 0 < b$라 하면, $q(0) = 1$이고 $q \in \mathcal{P}_k$인 $q$는 $[a, b]$에서 얼마나 작아질 수 있나요?

$0 \in [a, b]$이므로 최댓값은 언제나 $|q(0)| = 1$ 이상이고, $q = t^0$이 $1$을 이룹니다. $k$를 키워도 작아지지 않습니다. (5)에서 최댓값이 $k$와 함께 $0$으로 가는 것은 $0$이 구간 밖에 있기 때문입니다.
:::
