---
title: 수렴분수 분모의 곱 공식
title_en: Product Formula for the Denominators of Convergents
aliases: [분모의 곱 공식, 수렴분수의 분모와 로그의 합, 레비 정리의 보조정리, product formula for convergent denominators, denominators of convergents along the Gauss map]
kind: lemma
field: number-theory
msc: ["11A55", "11K50"]
level: undergrad
summary: 양의 정수의 무한 열 a 를 한 칸씩 밀어 얻는 열들의 연분수 값을 n개 곱하면 |qₙ₋₁θ − pₙ₋₁| 이 되고, 이 수는 1/(2qₙ) 과 1/qₙ 사이에 있다. 그래서 ln qₙ 에 값들의 로그의 합을 더한 수는 언제나 −ln 2 와 0 사이에 있다. 분모의 역수를 수렴분수의 곱으로 정확히 쓰는 식과, 값의 로그와 m번째 수렴분수의 로그의 차가 1/m 보다 작다는 것도 보인다.
requires: [even-and-odd, prime-number, well-ordering-principle, mathematical-induction, real-number-arithmetic, order-properties-of-reals, absolute-value, sequence, finite-sum-of-reals, finite-product-of-reals, natural-logarithm, laws-of-logarithm, fibonacci-numbers, binet-formula, finite-continued-fraction, continued-fraction-convergents, convergent-determinant-identity, continued-fraction-reversal, infinite-continued-fraction, continued-fraction-tail, continued-fraction-examples]
proof: full
sources:
  - ref: hazard-quadratic-irrationals-and-zeta-functions
    loc: "부록 A The Gauss transformation and the theorem of Lévy, (A.3)–(A.9), pp.23–24"
    checked: original
    note: "출처의 T 는 x 를 1/x 의 소수 부분으로 보내는 사상이고, 무리수 θ = [0; a₁, a₂, …] 에서 Tᵏ(θ) 는 이 항목의 θ(shiftᵏ a) 이다. 출처는 |qₙθ − pₙ| 과 |qₙ₋₁θ − pₙ₋₁| 의 비가 Tⁿ(θ) 라는 (A.5)를 곱해 (A.6)을 얻으며, 첫 인수 θ 를 곱하고 번호를 하나 옮기면 (3)의 등식이다. (A.8), (A.9)에서 ln qₙ 과 견준다. (3)의 두 상수 1/2 과 1 은 기존 항목의 오차 식에서 얻었고, 증명은 완전몫의 곱으로 이 사이트가 썼다. (1)의 (ii)와 (2)의 증명도 이 사이트가 썼다."
  - ref: stein-elementary-number-theory
    loc: "5.3절 Infinite Continued Fractions, 5.3.2 소절 Convergence of Infinite Continued Fractions, Theorem 5.3.10 의 증명, pp.106–107"
    checked: original
    note: "값과 수렴분수의 차의 정확한 식이 이 증명 안에 있다. 여기서는 그것을 진술로 올린 연분수의 꼬리와 완전몫 항목의 (5)로 쓴다."
  - ref: sun-n-continued-fractions
    loc: "5절 Theorem 5.2 의 증명 (p.11–12)"
    checked: original
    note: "출처의 N = 1 인 경우이다. 변환을 n 번 한 값이 |qₙx − pₙ| 과 |qₙ₋₁x − pₙ₋₁| 의 비라는 식으로 로그의 합을 ln |qₙx − pₙ| 으로 바꾸고, 이것을 qₙ 과 qₙ₊₁ 의 역수로 위아래에서 누른다. (3)과 같은 발상이다."
  - ref: singh-zhang-hildebrand-gauss-kuzmin
    loc: "2.2절 Lemma 2.2 의 (iii) (p.10)"
    checked: original
    note: "낱말 앞에 글자 t 를 붙였을 때 새 분자가 원래 낱말의 분모와 같다는 것이 행렬의 첫 행에 있다. (1)의 (i)의 등식이 이것에 해당하고, 확인 질문 '$p_n(a)$는 $a_1$에 따라 달라질까?'도 이 사실을 묻는다. 출처는 행렬의 곱으로, 이 항목은 연분수의 뒤집기 공식으로 증명한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
무한 단순 연분수와 그 값, $p_k$, $q_k$($k \ge -1$)는 [[infinite-continued-fraction|무한 단순 연분수]]의 것, $F_k$는 [[fibonacci-numbers|피보나치 수]]의 것, 자연로그 $\ln$은 [[natural-logarithm]]의 것, 유한 합은 [[finite-sum-of-reals|실수의 유한 합]]의 것, $n$개의 실수의 곱은 [[finite-product-of-reals|실수의 유한 곱]]의 것이다.

$\mathbb{N}^{\mathbb{N}}$은 $\mathbb{N}$에서 $\mathbb{N}$으로의 함수, 곧 자연수의 무한 열 $a = (a_1, a_2, a_3, \dots)$ 전체의 집합이다. $a \in \mathbb{N}^{\mathbb{N}}$과 $0$ 이상인 정수 $k$에 대하여 $j$번째 항이 $a_{k+j}$인 열을
$$
\operatorname{shift}^k a = (a_{k+1}, a_{k+2}, a_{k+3}, \dots)
$$
로 쓴다. $\operatorname{shift}^0 a = a$이고, $\operatorname{shift}^1 a$를 $\operatorname{shift} a$로도 쓴다. $0$ 이상인 정수 $k$, $m$에 대하여 $\operatorname{shift}^k(\operatorname{shift}^m a) = \operatorname{shift}^{k+m} a$이다.

$0, a_1, a_2, \dots$는 무한 단순 연분수이다. 그 $p_k$, $q_k$를 $p_k(a)$, $q_k(a)$로, 그 값을
$$
\theta(a) = [0; a_1, a_2, a_3, \dots]
$$
로 쓴다. $0 < \theta(a) < 1$이다(아래 증명). $k \ge 0$이면 $p_k(a)$와 $q_k(a)$는 $a_1, \dots, a_k$만으로 정해진다([[continued-fraction-convergents|수렴분수와 점화식]]의 (1), (6)).

모든 $a \in \mathbb{N}^{\mathbb{N}}$에 대하여 다음이 성립한다.

1. (한 칸 밀기와 분모의 곱 공식)
   - (i) $0$ 이상인 모든 정수 $k$에서 $p_k(a) = q_{k-1}(\operatorname{shift} a)$이고, $p_k(a) \ge F_k$, $q_k(a) \ge F_{k+1}$이다. 특히 $k \ge 1$이면 $p_k(a) \ge 1$이다.
   - (ii) 자연수 $n$에 대하여, $k = 0, 1, \dots, n - 1$의 차례로 늘어놓은 $n$개의 수
     $$
     \frac{p_{n-k}(\operatorname{shift}^k a)}{q_{n-k}(\operatorname{shift}^k a)}
     $$
     의 곱은 $\dfrac{1}{q_n(a)}$이다.
2. (수렴분수의 로그) 모든 자연수 $m$에서
   $$
   \begin{aligned}
   \Bigl| \ln \theta(a) - \ln \frac{p_m(a)}{q_m(a)} \Bigr| &< \frac{1}{F_m F_{m+1}} \\
   &\le \frac{1}{m}
   \end{aligned}
   $$
   이다.
3. (값의 곱과 분모) 모든 자연수 $n$에서
   $$
   \begin{aligned}
   &\theta(a)\,\theta(\operatorname{shift} a) \cdots \theta(\operatorname{shift}^{n-1} a) \\
   &\quad = |q_{n-1}(a)\,\theta(a) - p_{n-1}(a)|
   \end{aligned}
   $$
   이고, 이 수는 $\dfrac{1}{2 q_n(a)}$보다 크고 $\dfrac{1}{q_n(a)}$보다 작다. 따라서
   $$
   \begin{aligned}
   -\ln 2 &< \ln q_n(a) \\
   &\quad + \sum_{k=1}^{n} \ln \theta(\operatorname{shift}^{k-1} a) \\
   &< 0
   \end{aligned}
   $$
   이다.
:::

:::english
Infinite simple continued fractions, their values, and $p_k$, $q_k$ ($k \ge -1$) are those of infinite simple continued fractions; $F_k$ is a Fibonacci number, $\ln$ is the natural logarithm, finite sums are finite sums of reals, and the product of $n$ real numbers is the finite product of reals.

$\mathbb{N}^{\mathbb{N}}$ is the set of functions from $\mathbb{N}$ to $\mathbb{N}$, that is, of infinite sequences $a = (a_1, a_2, a_3, \dots)$ of natural numbers. For $a \in \mathbb{N}^{\mathbb{N}}$ and an integer $k \ge 0$, the sequence whose $j$th term is $a_{k+j}$ is written
$$
\operatorname{shift}^k a = (a_{k+1}, a_{k+2}, a_{k+3}, \dots).
$$
We have $\operatorname{shift}^0 a = a$, and $\operatorname{shift}^1 a$ is also written $\operatorname{shift} a$. For integers $k, m \ge 0$, $\operatorname{shift}^k(\operatorname{shift}^m a) = \operatorname{shift}^{k+m} a$.

The sequence $0, a_1, a_2, \dots$ is an infinite simple continued fraction. We write its $p_k$, $q_k$ as $p_k(a)$, $q_k(a)$ and its value as
$$
\theta(a) = [0; a_1, a_2, a_3, \dots].
$$
We have $0 < \theta(a) < 1$ (proved below). For $k \ge 0$, $p_k(a)$ and $q_k(a)$ are determined by $a_1, \dots, a_k$ alone, by (1) and (6) of convergents and their recurrence.

For every $a \in \mathbb{N}^{\mathbb{N}}$ the following hold.

1. (Shifting by one, and the product formula for denominators)
   - (i) For every integer $k \ge 0$, $p_k(a) = q_{k-1}(\operatorname{shift} a)$, $p_k(a) \ge F_k$ and $q_k(a) \ge F_{k+1}$. In particular $p_k(a) \ge 1$ if $k \ge 1$.
   - (ii) For a natural number $n$, the product of the $n$ numbers
     $$
     \frac{p_{n-k}(\operatorname{shift}^k a)}{q_{n-k}(\operatorname{shift}^k a)},
     $$
     listed in the order $k = 0, 1, \dots, n - 1$, is $\dfrac{1}{q_n(a)}$.
2. (Logarithms of convergents) For every natural number $m$,
   $$
   \begin{aligned}
   \Bigl| \ln \theta(a) - \ln \frac{p_m(a)}{q_m(a)} \Bigr| &< \frac{1}{F_m F_{m+1}} \\
   &\le \frac{1}{m} .
   \end{aligned}
   $$
3. (Product of values, and denominators) For every natural number $n$,
   $$
   \begin{aligned}
   &\theta(a)\,\theta(\operatorname{shift} a) \cdots \theta(\operatorname{shift}^{n-1} a) \\
   &\quad = |q_{n-1}(a)\,\theta(a) - p_{n-1}(a)| ,
   \end{aligned}
   $$
   and this number is greater than $\dfrac{1}{2 q_n(a)}$ and less than $\dfrac{1}{q_n(a)}$. Hence
   $$
   \begin{aligned}
   -\ln 2 &< \ln q_n(a) \\
   &\quad + \sum_{k=1}^{n} \ln \theta(\operatorname{shift}^{k-1} a) \\
   &< 0 .
   \end{aligned}
   $$
:::

## 직관

수렴분수의 분모 $q_n$은 점화식 $q_n = a_n q_{n-1} + q_{n-2}$로 자랍니다. 앞의 두 항이 섞여 있어서 $q_n$이 얼마나 빨리 커지는지를 숫자 $a_1, \dots, a_n$에서 바로 읽기는 어렵습니다. 이 보조정리는 $\ln q_n$을 같은 함수의 값 $n$개의 합으로 바꿉니다. 함수는 $-\ln \theta$ 하나이고, 넣는 열만 $a$, $\operatorname{shift} a$, $\operatorname{shift}^2 a$, $\dots$로 한 칸씩 밀립니다. 그래서 $\frac{1}{n} \ln q_n$을 묻는 일이 되풀이되는 사상을 따라 낸 평균을 묻는 일이 됩니다.

(3)의 등식은 자로 길이를 재는 과정으로 읽을 수 있습니다. 길이 $1$인 자로 길이 $\theta(a)$를 재고, 남은 것으로 다시 앞의 자를 재는 일을 되풀이합니다. 매번 남는 길이는 바로 앞에 남은 길이의 $\theta(\operatorname{shift}^k a)$배입니다. $n$번째에 남은 길이가 $|q_{n-1}\theta(a) - p_{n-1}|$이고, 줄어든 비율을 모두 곱한 것이 왼쪽입니다. 이 길이가 $1/q_n$과 두 배 안에서 같다는 것이 뒤의 부등식입니다.

(1)의 (ii)는 어림이 아닌 정확한 식입니다. 값 $\theta(\operatorname{shift}^k a)$ 대신 유한한 수렴분수를 쓰면 곱이 꼭 $1/q_n$이 됩니다. (2)는 값과 수렴분수를 바꿀 때 로그가 얼마나 달라지는지를 열 $a$에 기대지 않는 상수로 누릅니다. $\ln \theta$를 처음 $m$개의 숫자만 보는 함수로 $1/m$ 안에서 고르게 어림할 수 있다는 뜻입니다.

## 증명

:::idea
$p_{n-k}(\operatorname{shift}^k a)$는 한 칸 더 민 열의 분모이므로 곱에서 이웃한 분자와 분모가 지워진다. 값의 곱은 완전몫의 곱의 역수이고, 완전몫 $n$개의 곱은 꼬리 공식의 분모 $r_n q_{n-1} + q_{n-2}$와 같다.
:::

:::hint
(1)의 (i)은 [[continued-fraction-reversal|연분수의 뒤집기 공식]]의 (1)에서 앞에 붙이는 수를 $0$으로 둔 것이다.
:::

:::hint
(2)에서는 $0 < t \le s$이면 $0 \le \ln s - \ln t \le \frac{s - t}{t}$라는 것을 쓴다. $m$이 홀수이면 작은 쪽인 $\theta(a)$를 다시 $m + 1$번째 수렴분수로 아래에서 누른다.
:::

:::hint
(3)에서는 $D_n = r_{n+1} q_n + q_{n-1}$로 두고 $D_n = r_{n+1} D_{n-1}$을 보인다.
:::

:::proof
$a \in \mathbb{N}^{\mathbb{N}}$을 정하고 $p_k = p_k(a)$, $q_k = q_k(a)$, $\theta = \theta(a)$로 쓴다. 무한 단순 연분수 $0, a_1, a_2, \dots$의 첫 항이 $0$이므로 [[continued-fraction-tail|연분수의 꼬리와 완전몫]]의 (6)에 의해 $0 < \theta < 1$이다. 수렴분수와 점화식의 (6)에 의해 $k \ge 0$이면 $q_k \ge 1$이고, $p_k$와 $q_k$는 정수이다.

**(1)** (i) $k = 0$이면 $p_0 = 0 = q_{-1}(\operatorname{shift} a)$이다. $k \ge 1$이라 하자. 연분수의 뒤집기 공식의 (1)을 항이 $k$개인 유한 연분수 $a_1, \dots, a_k$와 $c = 0$에 쓰면, $0, a_1, \dots, a_k$의 $k$번째 분자는 $0$번째 항이 $a_1$인 유한 연분수 $a_1, \dots, a_k$의 $k - 1$번째 분모이다. 앞의 것은 $p_k(a)$이다. 분모의 점화식에는 $0$번째 항이 나오지 않으므로 뒤의 것은 첫 항만 $0$으로 바꾼 $0, a_2, \dots, a_k$의 $k - 1$번째 분모, 곧 $q_{k-1}(\operatorname{shift} a)$와 같다. 따라서 $p_k(a) = q_{k-1}(\operatorname{shift} a)$이다.

[[convergent-determinant-identity|수렴분수의 행렬식 항등식과 기약성]]의 (5)의 (iii)과 (6)에 의해 모든 $a \in \mathbb{N}^{\mathbb{N}}$과 $k \ge 0$에서 $q_k(a) \ge F_{k+1}$이다. $k \ge 1$이면 이것을 $\operatorname{shift} a$에 써서 $p_k(a) = q_{k-1}(\operatorname{shift} a) \ge F_k$를 얻고, 피보나치 수의 (2)에 의해 $F_k \ge 1$이다. $k = 0$이면 $p_0(a) = 0 = F_0$이다.

(ii) $0 \le k \le n$인 정수 $k$에 대하여 $Q_k = q_{n-k}(\operatorname{shift}^k a)$로 두면 $Q_k \ge 1$이다. $0 \le k \le n - 1$이면 $n - k \ge 1$이므로 (i)을 $\operatorname{shift}^k a$에 써서
$$
\begin{aligned}
p_{n-k}(\operatorname{shift}^k a) &= q_{n-k-1}(\operatorname{shift}^{k+1} a) \\
&= Q_{k+1}
\end{aligned}
$$
이다. 그래서 문제의 $n$개의 수는 차례로 $Q_1/Q_0, Q_2/Q_1, \dots, Q_n/Q_{n-1}$이다. $1 \le i \le n$일 때 처음 $i$개의 곱이 $Q_i/Q_0$이라는 것은 $i$에 대한 [[mathematical-induction|귀납법]]과 실수의 유한 곱의 (1)에서 나온다. $i = n$이면 곱은 $Q_n/Q_0 = q_0(\operatorname{shift}^n a)/q_n(a) = 1/q_n(a)$이다.

**(2)** $0 < t \le s$이면 [[laws-of-logarithm|로그의 성질]]의 (2)와 자연로그의 (3), (6)에 의해
$$
\begin{aligned}
0 \le \ln s - \ln t &= \ln \frac{s}{t} \\
&\le \frac{s}{t} - 1 = \frac{s - t}{t}
\end{aligned}
$$
이다. $m$을 자연수라 하고 $c_m = p_m/q_m$으로 두자. (1)에 의해 $c_m > 0$이고, 무한 단순 연분수의 (3)에 의해 $|\theta - c_m| < \frac{1}{q_m q_{m+1}}$이다.

$m$이 짝수이면 무한 단순 연분수의 (2)에 의해 $c_m < \theta$이다. $s = \theta$, $t = c_m$으로 두면 (1)의 (i)에 의해
$$
\begin{aligned}
&|\ln \theta - \ln c_m| \\
&\quad \le \frac{\theta - c_m}{c_m} < \frac{1}{p_m q_{m+1}} \\
&\quad \le \frac{1}{F_m F_{m+2}} \le \frac{1}{F_m F_{m+1}}
\end{aligned}
$$
이다. 마지막은 $F_{m+1} \le F_{m+2}$에서 나온다.

$m$이 홀수이면 $m + 1$은 짝수이므로 $0 < c_{m+1} < \theta < c_m$이다. $s = c_m$, $t = \theta$로 두면
$$
\begin{aligned}
&|\ln \theta - \ln c_m| \\
&\quad \le \frac{c_m - \theta}{\theta} < \frac{c_m - \theta}{c_{m+1}} \\
&\quad < \frac{1}{q_m q_{m+1}} \cdot \frac{q_{m+1}}{p_{m+1}} \\
&\quad = \frac{1}{q_m p_{m+1}} \\
&\quad \le \frac{1}{F_{m+1} F_{m+1}} \le \frac{1}{F_m F_{m+1}}
\end{aligned}
$$
이다.

모든 자연수 $m$에서 $F_{m+1} \ge m$이다. $F_2 = 1$이고, $F_{m+1} \ge m$이면 피보나치 수의 (2)에 의해 $F_{m+2} > F_{m+1} \ge m$이므로 [[prime-number|(Z1)]]에 의해 $F_{m+2} \ge m + 1$이다. $F_m \ge 1$이므로 $F_m F_{m+1} \ge m$이다.

**(3)** 무한 단순 연분수 $0, a_1, a_2, \dots$의 $j$번째 완전몫을 $r_j$라 하자. $j \ge 1$이면 $r_j = [a_j; a_{j+1}, a_{j+2}, \dots]$이다. $\operatorname{shift}^{j-1} a = (a_j, a_{j+1}, \dots)$이므로 연분수의 꼬리와 완전몫의 (6)을 $0, a_j, a_{j+1}, \dots$에 쓰면
$$
\theta(\operatorname{shift}^{j-1} a) = \frac{1}{r_j}
$$
이다. $0$ 이상인 정수 $n$에 대하여 $D_n = r_{n+1} q_n + q_{n-1}$로 두자. 모든 자연수 $n$에서 $D_{n-1} = r_1 r_2 \cdots r_n$임을 귀납법으로 보인다. $n = 1$이면 $D_0 = r_1 \cdot 1 + 0 = r_1$이다. $n$에서 성립한다고 하자. 연분수의 꼬리와 완전몫의 (3)에 의해 $r_n = a_n + 1/r_{n+1}$이므로
$$
\begin{aligned}
&r_{n+1} D_{n-1} \\
&\quad = r_{n+1} (r_n q_{n-1} + q_{n-2}) \\
&\quad = r_{n+1} (a_n q_{n-1} + q_{n-2}) + q_{n-1} \\
&\quad = r_{n+1} q_n + q_{n-1} = D_n
\end{aligned}
$$
이고, 귀납 가정에 의해 $D_n = r_1 \cdots r_n r_{n+1}$이다.

$r_j$와 $1/r_j$를 곱하면 $1$이므로 실수의 유한 곱의 (3), (4)에 의해 $n$개의 수 $\theta(\operatorname{shift}^{j-1} a) = 1/r_j$($1 \le j \le n$)의 곱은 $1/D_{n-1}$이다. 연분수의 꼬리와 완전몫의 (5)에 의해 $|q_{n-1} \theta - p_{n-1}| = 1/D_{n-1}$이고 $q_n < D_{n-1} < q_n + q_{n-1}$이다. 수렴분수의 행렬식 항등식과 기약성의 (5)의 (ii)에 의해 $q_{n-1} \le q_n$이므로 $q_n < D_{n-1} < 2 q_n$이고, 역수를 잡으면 곱에 대한 두 부등식을 얻는다.

로그의 성질의 (1)과 실수의 유한 곱의 (1)로 $n$에 대한 귀납법을 쓰면 이 곱의 로그는 $\sum_{k=1}^{n} \ln \theta(\operatorname{shift}^{k-1} a)$이다. $\ln$은 순증가이므로 로그의 성질의 (1), (2)에 의해
$$
\begin{aligned}
-\ln 2 - \ln q_n &< \sum_{k=1}^{n} \ln \theta(\operatorname{shift}^{k-1} a) \\
&< -\ln q_n
\end{aligned}
$$
이다. 각 변에 $\ln q_n$을 더하면 된다.
:::

## 예시와 반례

:::example[항이 1, 2, 3, 4, … 인 열]
$a_k = k$이면 $p_1, \dots, p_4$는 $1, 2, 7, 30$이고 $q_1, \dots, q_4$는 $1, 3, 10, 43$입니다. $n = 3$일 때 (1)의 (ii)의 세 수는 $\frac{7}{10}$, $[0; 2, 3] = \frac{3}{7}$, $[0; 3] = \frac{1}{3}$이고 곱은 $\frac{1}{10} = \frac{1}{q_3}$입니다. 분자 $7$과 $3$이 다음 분수의 분모로 다시 나와 지워집니다.

값으로 곱하면 $\theta(a)$, $\theta(\operatorname{shift} a)$, $\theta(\operatorname{shift}^2 a)$는 약 $0.69777$, $0.43313$, $0.30879$이고 곱은 약 $0.09332$입니다. (3)이 말하는 대로 $\frac{1}{20}$과 $\frac{1}{10}$ 사이에 있습니다.
:::

:::counterexample[(3)의 차가 0 으로 간다는 추측]
$n$이 커지면 $\ln q_n(a)$와 로그의 합이 점점 상쇄되어 (3)의 가운데 수가 $0$으로 갈 것 같지만, 그렇지 않은 열이 있습니다. 모든 항이 $1$인 열에서는 어느 $k$에서나 $\operatorname{shift}^k a = a$입니다. [[continued-fraction-examples|무한 연분수의 예]]의 (2)에 의해 $q_n(a) = F_{n+1}$이고, 황금비 $\alpha$에 대하여 $[1; 1, 1, \dots] = \alpha$이므로 $\theta(a) = 1/\alpha$입니다.

그래서 (3)의 가운데 수는 $\ln F_{n+1} - n \ln \alpha$입니다. [[binet-formula|비네 공식]]의 (4)에 의해 $F_{n+1}$과 $\alpha^{n+1}/\sqrt{5}$의 차는 $\frac{1}{2}$보다 작으므로, 이 수는 $\ln(\alpha/\sqrt{5})$, 약 $-0.3235$로 갑니다. (3)은 차가 유계라는 것만 말하고, $n$으로 나누면 $0$으로 간다는 데에는 그것으로 충분합니다.
:::

## 확인 질문

:::check[$p_n(a)$는 $a_1$에 따라 달라질까?]
달라지지 않습니다. (1)의 (i)에 의해 $p_n(a) = q_{n-1}(\operatorname{shift} a)$이고 $\operatorname{shift} a$에는 $a_1$이 없습니다. 예컨대 $[0; 2, 3] = \frac{3}{7}$과 $[0; 5, 3] = \frac{3}{16}$은 분자가 같습니다.
:::

:::check[(3)의 $\frac{1}{2q_n(a)}$에서 $2$를 더 작은 상수로 바꿀 수 있을까?]
없습니다. $n = 1$이고 $a = (1, 1, M, 1, 1, \dots)$이면 $q_1(a) = 1$이고 (3)의 곱은 $\theta(a)$ 하나입니다. $M$을 키우면 $[0; 1, 1, M, \dots]$은 $[0; 1, 1] = \frac{1}{2}$에 얼마든지 가까워집니다. $M = 1000$이면 약 $0.50025$입니다. 같은 까닭으로 $a = (1, M, 1, 1, \dots)$을 보면 위쪽 상수 $1$도 줄일 수 없습니다.
:::
