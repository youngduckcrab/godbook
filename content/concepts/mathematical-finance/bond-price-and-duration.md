---
title: 채권의 가격과 듀레이션
title_en: Bond Price and Duration
aliases: [채권, 만기수익률, 듀레이션, 맥컬리 듀레이션, 컨벡시티, 면역화, 수익률 곡선의 평행 이동, bond, yield to maturity, duration, Macaulay duration, convexity of a bond, immunization]
kind: theorem
field: mathematical-finance
msc: ["91G30", "26A51"]
level: undergrad
summary: 정해진 시각에 정해진 금액을 주는 채권의 가격을 연속이율의 함수로 보고, 가격마다 이율이 하나 있다는 것을 보인다. 지급 시각의 가중평균인 듀레이션이 가격의 로그의 기울기라는 것과, 듀레이션으로 만든 지수함수가 가격을 모든 이율에서 아래에서 받친다는 것을 증명한다. 이것에서 듀레이션을 맞춘 지급이 한 번의 빚을 모든 이율에서 덮는다는 면역화 정리를 얻는다.
requires: [present-value, finite-sum-of-reals, exponential-function, convex-function, chain-rule, finite-sums-of-functions, linearity-and-order-of-finite-sums, derivative-and-monotonicity, convexity-by-derivatives, differentiable-implies-continuous, intermediate-value-theorem, derivative-rules, laws-of-exponential-function, interior-extremum, natural-logarithm]
proof: full
sources:
  - ref: haugh-foundations-of-financial-engineering
    loc: "files/FoundationsFE/DeterministicCashFlows.pdf, 2.2절 Yield-to-Maturity, 식 (5) (p.5), 2.3절 Macauley Duration, 식 (6), Exercise 3 (p.6), 2.4절 Convexity, 식 (8), (9) (p.6), 2.5절 Immunization, 식 (10) (p.6), 채권을 모은 것의 듀레이션 (p.7), 2.6절 Example 6 (p.8), Remark 1 (p.9)"
    checked: original
    note: "출처는 한 해에 m 번 이자를 붙이는 이율 λ 로 가격을 쓰고, 듀레이션을 현재가치를 무게로 하는 지급 시각의 가중평균, 컨벡시티를 P''/P 로 정한다. 이 항목은 연속이율 y 를 쓰므로 P' = −DP 에 1 + λ/m 으로 나누는 인수가 없고, 컨벡시티가 t_k^2 의 가중평균이 된다. (6)이 이산 복리와의 관계이며 출처의 수정 듀레이션 D_M 에 해당한다. Exercise 3 은 지급이 한 번인 채권의 듀레이션을 묻는다. Example 6 은 빚이 하나이고 지급이 모두 0 이상이며 값과 듀레이션을 맞추면 지금의 이율에서 차의 이계도함수가 0 이상임을 보인다. 이 항목의 (5)는 이율 전체에서의 부등식이고, 증명은 (4)의 부등식에서 온다. Remark 1 은 이 결과가 금리의 평행 이동만 허락하는 모형에 차익거래가 있다는 말로 읽힌다고 적는다. p.5 는 가격이 λ 의 감소함수라는 것을, p.6 은 듀레이션이 0 이상이고 만기 이하라는 것을 적는다. (1)의 순감소와 (3)의 (i)에 해당한다. p.7 은 여러 증권을 모은 것의 듀레이션이 현재가치의 비를 무게로 한 가중평균이라고 적는다. 확인 질문 '채권 두 개를 합친 지급의 듀레이션은 두 듀레이션의 평균일까요?'와 같은 사실이다."
  - ref: coelho-mathfinlib
    loc: "MathFinLib/Models/Rates/Immunization.lean, bondPortfolioValue (65–67줄), hasDerivAt_bondPortfolioValue_r (76–79줄), strictAnti_bondPortfolioValue (97–99줄); MathFinLib/Models/Rates/ConvexityImmunization.lean, hasDerivAt_deriv_bondPortfolioValue_r (107–109줄), bondPortfolio_surplus_isLocalMin (156–161줄); MathFinLib/Models/Rates/MacaulayModified.lean, modifiedNumerator_eq_macaulayNumerator_div (101–104줄)"
    checked: original
    note: "출처는 연속이율의 가격을 지수함수의 합으로 두고 두 번 미분한다. hasDerivAt 로 시작하는 두 정리가 (2)에, strictAnti_bondPortfolioValue 가 (1)의 순감소에 해당한다. bondPortfolio_surplus_isLocalMin 은 듀레이션이 같고 컨벡시티가 진짜로 클 때 차가 그 이율에서 극소라는 것이다. (5)는 빚이 한 번의 지급일 때의 모든 이율에서의 꼴이다. modifiedNumerator_eq_macaulayNumerator_div 는 정수 시각의 지급에서 이산 복리의 수정 듀레이션이 매콜리 듀레이션을 1 + y 로 나눈 것임을 분자끼리의 등식으로 적은 것으로, (6)에 나오는 인수 1/(1 + i) 와 같은 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
연속이율과 현재가치는 [[present-value|이자와 현재가치]]의 것이고, 합은 [[finite-sum-of-reals|실수의 유한 합]], $e^x$는 [[exponential-function|지수함수]]의 것이다. 볼록과 순볼록은 [[convex-function|볼록함수]]의 것이다.

**채권.** $n$은 자연수이고, $0 < t_1 < \cdots < t_n$인 실수 $t_1, \dots, t_n$(지급 시각)과 $0$ 이상인 실수 $c_1, \dots, c_n$(지급액)이 있으며 $c_k > 0$인 $k$가 있다고 하자. 이런 자료를 **채권**(bond)이라 한다. 실수 $y$에 대하여 $y$를 모든 시각에 쓰는 연속이율로 할 때의 가격을
$$
P(y) = \sum_{k=1}^{n} c_ke^{-t_ky}
$$
으로 둔다. $w_k(y) = c_ke^{-t_ky}/P(y)$로 두고
$$
\begin{aligned}
D(y) &= \sum_{k=1}^{n} w_k(y)\,t_k, \\
K(y) &= \sum_{k=1}^{n} w_k(y)\,t_k^2
\end{aligned}
$$
을 각각 이율 $y$에서의 **듀레이션**(duration)과 **컨벡시티**(convexity)라 한다. 아래 (1)에 의해 $P(y) > 0$이다. $w_k(y) \ge 0$이고 $w_1(y) + \cdots + w_n(y) = 1$이므로 듀레이션은 지급 시각의 가중평균이다.

다음이 성립한다.

1. (가격과 이율) 모든 $y$에서 $P(y) > 0$이고, $P : \mathbb{R} \to \mathbb{R}$는 순감소이고 순볼록이며, $P$의 값 전체의 집합은 $(0, \infty)$이다. 따라서 $p > 0$마다 $P(y) = p$인 실수 $y$가 정확히 하나 있다. 이 $y$를 가격 $p$에서의 **만기수익률**(yield to maturity)이라 한다.
2. (도함수) $P$는 2번 미분가능하고 $P' = -DP$, $P'' = KP$이다.
3. (듀레이션의 범위와 변화)
   - (i) $c_k > 0$인 $t_k$ 가운데 가장 작은 것을 $\alpha$, 가장 큰 것을 $\beta$라 하면 $\alpha \le D(y) \le \beta$이다.
   - (ii) $K(y) - D(y)^2 = \sum_{k=1}^{n} w_k(y)\bigl(t_k - D(y)\bigr)^2 \ge 0$이고, 등호는 정확히 $c_k > 0$인 $k$가 하나뿐일 때 성립한다.
   - (iii) $D$는 미분가능하고 $D' = -(K - D^2)$이다. 따라서 $D$는 단조감소이다.
4. (모든 이율에서의 아래 어림) 모든 실수 $y$, $h$에서
   $$
   P(y + h) \ge P(y)\,e^{-D(y)h}
   $$
   이다. 등호는 정확히 $h = 0$이거나 $c_k > 0$인 $k$가 하나뿐일 때 성립한다.
5. (면역화) $L > 0$, $T > 0$이고 $y_0$이 실수이며 $P(y_0) = Le^{-Ty_0}$이라 하자. 다음 둘은 서로 같은 말이다.
   - (가) $D(y_0) = T$이다.
   - (나) 모든 실수 $y$에서 $P(y) \ge Le^{-Ty}$이다.
6. (한 시기의 이자율과의 관계) $i > -1$에서 $Q(i) = P(\ln(1 + i))$로 두면 $Q'(i) = -\dfrac{D(\ln(1 + i))}{1 + i}\,Q(i)$이다. 모든 $k$에서 $t_k = k$이면 $Q(i)$는 현금흐름 $(0, c_1, \dots, c_n)$의 현재가치 $\operatorname{pv}$이다.
:::

:::english
We use continuously compounded rates and present values.

**Bond.** Let $n$ be a natural number, $0 < t_1 < \cdots < t_n$ real numbers (payment times) and $c_1, \dots, c_n \ge 0$ real numbers (payments) with $c_k > 0$ for some $k$. Such data are called a **bond**. For real $y$, the price when $y$ is the continuously compounded rate used at all times is $P(y) = \sum_{k=1}^{n} c_ke^{-t_ky}$. Put $w_k(y) = c_ke^{-t_ky}/P(y)$; the numbers $D(y) = \sum_{k=1}^{n} w_k(y)\,t_k$ and $K(y) = \sum_{k=1}^{n} w_k(y)\,t_k^2$ are called the **duration** and the **convexity** at rate $y$. By (1) below $P(y) > 0$. Since $w_k(y) \ge 0$ and $w_1(y) + \cdots + w_n(y) = 1$, the duration is a weighted mean of the payment times.

1. (Price and yield) $P(y) > 0$ for all $y$; $P : \mathbb{R} \to \mathbb{R}$ is strictly decreasing and strictly convex, and its set of values is $(0, \infty)$. Hence for each $p > 0$ there is exactly one real $y$ with $P(y) = p$, called the **yield to maturity** at price $p$.
2. (Derivatives) $P$ is twice differentiable, $P' = -DP$ and $P'' = KP$.
3. (Range and change of the duration)
   - (i) If $\alpha$ and $\beta$ are the smallest and the largest of the $t_k$ with $c_k > 0$, then $\alpha \le D(y) \le \beta$.
   - (ii) $K(y) - D(y)^2 = \sum_{k=1}^{n} w_k(y)\bigl(t_k - D(y)\bigr)^2 \ge 0$, with equality exactly when only one $k$ has $c_k > 0$.
   - (iii) $D$ is differentiable and $D' = -(K - D^2)$. Hence $D$ is decreasing.
4. (Lower bound at every rate) For all real $y$, $h$, $P(y + h) \ge P(y)\,e^{-D(y)h}$. Equality holds exactly when $h = 0$ or only one $k$ has $c_k > 0$.
5. (Immunization) Let $L > 0$, $T > 0$, $y_0 \in \mathbb{R}$ and $P(y_0) = Le^{-Ty_0}$. The following are equivalent: (a) $D(y_0) = T$; (b) $P(y) \ge Le^{-Ty}$ for all real $y$.
6. (Relation to the rate per period) For $i > -1$ put $Q(i) = P(\ln(1 + i))$. Then $Q'(i) = -\dfrac{D(\ln(1 + i))}{1 + i}\,Q(i)$. If $t_k = k$ for all $k$, then $Q(i)$ is the present value $\operatorname{pv}$ of the cash flow $(0, c_1, \dots, c_n)$.
:::

## 직관

시각이 적힌 막대 위의 $t_k$에 무게 $w_k$인 추를 올려놓으면, 막대가 평형이 되는 받침점이 듀레이션 $D$입니다. 지급이 한 번뿐이면 듀레이션은 바로 그 시각입니다. 이율이 오르면 먼 시각의 추가 더 큰 비율로 가벼워지므로 받침점은 앞으로 당겨지거나 제자리에 있습니다. (3)의 (iii)이 이 말이고, $K - D^2$은 추들이 받침점에서 흩어진 정도입니다.

(2)의 첫 식은 가격의 상대적인 변화율이 $-D$라는 뜻입니다. 이율이 조금 오를 때 이 채권은 시각 $D$에 한 번만 지급하는 채권처럼 움직입니다. (4)는 이 비교가 조금 움직일 때만이 아니라 아무리 크게 움직여도 한쪽으로 성립한다고 말합니다.

(5)는 이것을 빚에 맞춘 것입니다. 시각 $T$의 빚 하나와 값이 같고 듀레이션도 $T$인 지급들은, 이율이 어떻게 바뀌어도 값이 빚의 값 이상입니다. 다만 여기서 이율은 모든 시각에 같은 수 $y$ 하나입니다. 시각마다 이율이 따로 움직이는 경우에 대해서는 이 정리가 말하는 것이 없습니다.

컨벡시티는 볼록함수의 볼록과 같은 영어 낱말이지만, 이 항목에서는 $P''/P$인 수를 가리킵니다.

## 증명

:::idea
모든 것이 $e^{-t_ky}$의 합이므로 항마다 미분한다. 아래 어림은 $e^x \ge 1 + x$를 $x = -(t_k - D)h$에 쓰고 무게 $w_k$로 더한 것이다. 더하면 $x$의 평균이 $0$이 된다.
:::

:::hint
(3)의 (ii)는 제곱을 펼치고 $\sum w_k = 1$, $\sum w_kt_k = D$를 쓴다.
:::

:::hint
(5)에서 (나)를 가정하면 $P(y) - Le^{-Ty}$은 $y_0$에서 최솟값 $0$을 갖는다.
:::

:::proof
$E_k(y) = e^{-t_ky}$로 둔다. [[chain-rule|연쇄 법칙]]의 (2)와 [[exponential-function|지수함수]]의 (3)에 의해 $E_k$는 미분가능하고 $E_k' = -t_kE_k$이다. $E_k$의 값은 양수이다. $S = \{k : c_k > 0\}$으로 두면 $S$는 공집합이 아니다.

**(2)** 유한 합은 항마다 미분할 수 있으므로([[finite-sums-of-functions|함수의 유한 합]]의 (4)) $P' = -\sum_{k=1}^{n} t_kc_kE_k$이고, 한 번 더 미분하면 $P'' = \sum_{k=1}^{n} t_k^2c_kE_k$이다. $c_kE_k = w_kP$이므로 $P' = -DP$, $P'' = KP$이다. 여기서 쓴 $P > 0$은 바로 아래에서 보인다.

**(1)** $c_kE_k(y) \ge 0$이고 $k \in S$이면 양수이므로 $P(y) > 0$이다([[linearity-and-order-of-finite-sums|유한 합의 선형성과 부등식]]의 (6)). $t_k > 0$이므로 같은 까닭으로 $P' < 0$이고 $P'' > 0$이다. 따라서 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)에 의해 $P$는 순감소이고, [[convexity-by-derivatives|도함수로 보는 볼록]]의 (4)에 의해 순볼록이다.

$p > 0$이라 하자. $k \in S$를 하나 잡으면 $P(y) \ge c_ke^{-t_ky}$이고, $y_1 = -\ln(2p/c_k)/t_k$에서 오른쪽은 $2p$이므로 $P(y_1) > p$이다. 또 $C = c_1 + \cdots + c_n$으로 두면 $y \ge 0$일 때 $-t_ky \le -t_1y$이므로 $P(y) \le Ce^{-t_1y}$이고, $y_2 = \max\{0, \ln(2C/p)/t_1\}$에서 오른쪽은 $p/2$ 이하이므로 $P(y_2) < p$이다. $P$는 미분가능하므로 연속이고([[differentiable-implies-continuous|미분가능하면 연속]]), 순감소이므로 $y_1 < y_2$이다. [[intermediate-value-theorem|사잇값 정리]]의 (1)에 의해 $P(y) = p$인 $y$가 있고, 순감소이므로 하나뿐이다. $P$의 값은 모두 양수이므로 값 전체의 집합은 $(0, \infty)$이다.

**(3)** 아래에서 $y$를 고정하고 $w_k$, $D$, $K$로 쓴다.

(i) $k \in S$에서 $\alpha \le t_k \le \beta$이고 $k \notin S$이면 $w_k = 0$이므로, $w_k\alpha \le w_kt_k \le w_k\beta$를 더하면 된다.

(ii) 제곱을 펼치면
$$
\begin{aligned}
&\sum_{k=1}^{n} w_k(t_k - D)^2 \\
&\quad = \sum_{k=1}^{n} w_kt_k^2 - 2D\sum_{k=1}^{n} w_kt_k + D^2 \\
&\quad = K - D^2
\end{aligned}
$$
이다. 모든 항이 $0$ 이상이므로 합이 $0$인 것은 정확히 모든 $k \in S$에서 $t_k = D$일 때이다. $t_k$들은 서로 다르므로 이것은 $S$의 원소가 하나뿐이라는 말과 같다($S = \{k\}$이면 $w_k = 1$이고 $D = t_k$이다).

(iii) $D = -P'/P$이므로 [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (6)에 의해 미분가능하고
$$
\begin{aligned}
D' &= -\frac{P''P - P'P'}{P^2} \\
&= -K + D^2
\end{aligned}
$$
이다. (ii)에 의해 $D' \le 0$이므로 도함수와 증가·감소의 (3)에 의해 $D$는 단조감소이다.

**(4)** $x_k = -(t_k - D(y))h$로 두면 [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4)에 의해 $e^{x_k} \ge 1 + x_k$이고 등호는 $x_k = 0$일 때만 성립한다. $w_k = w_k(y) \ge 0$을 곱해 더하면
$$
\begin{aligned}
&\sum_{k=1}^{n} w_ke^{x_k} \\
&\quad \ge \sum_{k=1}^{n} w_k - h\sum_{k=1}^{n} w_k(t_k - D(y)) \\
&\quad = 1
\end{aligned}
$$
이다. 한편 $w_ke^{x_k} = c_ke^{-t_k(y + h)}e^{D(y)h}/P(y)$이므로 왼쪽은 $P(y + h)e^{D(y)h}/P(y)$이다. 이것이 부등식이다. 등호는 정확히 모든 $k \in S$에서 $(t_k - D(y))h = 0$일 때 성립한다. 이것은 $h = 0$이거나 모든 $k \in S$에서 $t_k = D(y)$라는 것이고, 뒤의 것은 (3)의 (ii)의 증명에서처럼 $S$의 원소가 하나뿐이라는 말이다.

**(5)** (가)를 가정하자. 실수 $y$에 대하여 $h = y - y_0$으로 (4)를 쓰면
$$
\begin{aligned}
P(y) &\ge P(y_0)e^{-T(y - y_0)} \\
&= Le^{-Ty_0}e^{-T(y - y_0)} \\
&= Le^{-Ty}
\end{aligned}
$$
이다.

(나)를 가정하고 $F(y) = P(y) - Le^{-Ty}$로 두자. $F \ge 0$이고 $F(y_0) = 0$이므로 $F$는 $y_0$에서 최솟값을 갖는다. [[interior-extremum|극값에서 미분계수는 0 이다]]의 (1), (3)에 의해 $F'(y_0) = 0$이다. 곧 $-D(y_0)P(y_0) + TLe^{-Ty_0} = 0$이고 $Le^{-Ty_0} = P(y_0) > 0$이므로 $D(y_0) = T$이다.

**(6)** $\ln(1 + i)$의 도함수는 $(1 + i)^{-1}$이므로([[natural-logarithm|자연로그]]의 (2)와 연쇄 법칙) $Q'(i) = P'(\ln(1 + i))(1 + i)^{-1}$이고, (2)를 넣으면 된다. $t_k = k$이면 이자와 현재가치의 (5)의 (ii)에 의해 $e^{-k\ln(1 + i)} = (1 + i)^{-k}$이므로 $Q(i) = \operatorname{pv}((0, c_1, \dots, c_n); i)$이다.
:::

## 예시와 반례

:::example[두 번 지급하는 채권]
시각 $1$과 $2$에 $2$와 $8$을 주는 채권은 $P(y) = 2e^{-y} + 8e^{-2y}$입니다. $y_0 = \ln 2$에서 $P = 1 + 2 = 3$이고 무게는 $1/3$, $2/3$이므로 $D = 5/3$, $K = 1/3 + 8/3 = 3$입니다. $K - D^2 = 2/9$는 흩어진 정도 $\frac{1}{3} \cdot \frac{4}{9} + \frac{2}{3} \cdot \frac{1}{9}$와 같습니다.

(4)에서 $h = -\ln 2$로 두면 $P(0) = 10$이 $3 \cdot 2^{5/3}$ 이상이라는 것입니다. $3 \cdot 2^{5/3}$은 $9.52$쯤입니다(반올림한 값).
:::

:::counterexample[듀레이션이 맞지 않는 지급]
시각 $1$에 빚 $1$이 있고, 시각 $2$에 한 번 지급하는 채권으로 $y_0 = 0$에서 값을 맞추면 $P(y) = e^{-2y}$입니다. 듀레이션은 $2$이고 $T = 1$입니다. $y = \ln 2$이면 채권의 값은 $1/4$, 빚의 값은 $1/2$이므로 모자랍니다. 이율이 내리면 반대로 남습니다.
:::

:::counterexample[음수인 지급이 있을 때]
지급액이 $0$ 이상이라는 가정을 빼면 (4)가 깨질 수 있습니다. 시각 $1$에 $-1$, $2$에 $4$, $3$에 $-1$을 주는 지급의 값은 $y = 0$에서 $2$이고 무게는 $-1/2, 2, -1/2$, 가중평균은 $2$입니다. $h = \ln 2$이면 값은 $-1/2 + 1 - 1/8 = 3/8$인데 $2e^{-2h} = 1/2$입니다.
:::

## 확인 질문

:::check[채권 두 개를 합친 지급의 듀레이션은 두 듀레이션의 평균일까요?]
같은 이율에서 가격을 무게로 하는 가중평균입니다. 두 채권의 가격을 $P_1$, $P_2$라 하면 $P' = P_1' + P_2' = -(D_1P_1 + D_2P_2)$이므로 $D = (P_1D_1 + P_2D_2)/(P_1 + P_2)$입니다. 두 가격이 같을 때에는 보통의 평균이 됩니다.
:::

:::check[시각 2 와 5 에만 지급하는 채권의 듀레이션이 6 일 수 있을까요?]
없습니다. (3)의 (i)에 의해 듀레이션은 $2$ 이상 $5$ 이하입니다. 두 지급액이 모두 양수이면 $2$와 $5$ 사이의 수이고 양 끝은 되지 않습니다.
:::
