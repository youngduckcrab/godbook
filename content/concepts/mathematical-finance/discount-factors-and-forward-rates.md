---
title: 할인 인자와 선도이율
title_en: Discount Factors and Forward Rates
aliases: [할인 인자, 현물이율, 선도이율, 이자율의 기간구조, 액면 이표율, 할인 인자의 되찾기, discount factor, spot rate, forward rate, term structure of interest rates, par coupon, bootstrapping]
kind: definition
field: mathematical-finance
msc: ["91G30"]
level: undergrad
summary: 시각마다 다른 이율을 쓸 수 있도록 시각 k 의 1 이 지금 얼마인지를 할인 인자로 정하고, 같은 정보를 현물이율과 선도이율로 바꾸어 적는다. 현물이율이 오르는 것과 선도이율이 현물이율 이상인 것이 같다는 것, 액면가로 거래되는 이표율이 선도이율의 가중평균이라는 것, 차례로 긴 채권의 가격에서 할인 인자를 하나씩 되찾는 법을 증명한다.
requires: [present-value, series-indexed-from-zero, finite-sum-of-reals, finite-product-of-reals, real-power, telescoping-sum]
proof: full
sources:
  - ref: haugh-foundations-of-financial-engineering
    loc: "files/FoundationsFE/DeterministicCashFlows.pdf, 3.1절 The Term Structure, Discount Factors and Present Values 의 Spot Rates, Discount Factors (p.9), Example 7, Forward Rates, 식 (17), Exercise 4, Short Forward Rates, Example 8 (p.10), Remark 2 (p.11)"
    checked: original
    note: "출처는 현물이율을 먼저 두고 할인 인자를 1/(1 + s_t/m)^{mt} 으로 정하며, 선도이율을 식 (17)로 적고 차익거래 논증으로 보이는 일을 Exercise 4 로 남긴다. 이 항목은 할인 인자를 먼저 두고 현물이율과 선도이율을 식으로 정한다. 이 항목의 f_k 는 시각 k − 1 에서 k 까지의 한 시기 이율로 출처의 짧은 선도이율 r^f_{k−1} 이고, (1)의 (ii)가 출처의 (1 + s_k)^k = (1 + r^f_0)…(1 + r^f_{k−1}) 이다. Example 8 은 이표만 다른 두 채권에서 무이표채의 가격을 얻고 Remark 2 는 그것으로 현물이율을 얻는다고 적는다. (5)는 만기가 차례로 긴 채권들에서 할인 인자를 얻는 것으로 같은 목적의 다른 계산이다."
  - ref: coelho-mathfinlib
    loc: "MathFinLib/Models/Rates/YieldCurve.lean, bootstrap_solve (99–102줄), stripDiscount (119–122줄), eq_stripDiscount_iff (130–131줄), existsUnique_discount_of_couponBonds (148–150줄); MathFinLib/Models/Rates/InterestRateSwap.lean, parSwapRate (66줄), payerSwapValue_eq_zero_iff (76–77줄)"
    checked: original
    note: "eq_stripDiscount_iff 는 마지막 지급이 0 이 아닌 삼각형 꼴의 가격 등식에 해가 하나뿐이고 차례로 푼 것이라는 것으로 (5)와 같은 진술이다. existsUnique_discount_of_couponBonds 는 그것을 이표와 액면가로 된 채권에 쓴 것이다. parSwapRate 는 금리 스왑의 값을 0 으로 만드는 고정 이율을 (P_0 − P_n)/A 로 정한 것으로, P_0 = 1 이고 A 가 할인 인자의 합이면 (4)의 첫째 식과 같다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
이자율과 현금흐름은 [[present-value|이자와 현재가치]]의 것이다. 합은 [[series-indexed-from-zero|0부터 번호가 붙은 수열의 합]]과 [[finite-sum-of-reals|실수의 유한 합]]의 것이고, 곱 $(1 + f_1) \cdots (1 + f_k)$는 [[finite-product-of-reals|실수의 유한 곱]], 양수의 거듭제곱 $a^{1/k}$은 [[real-power|양수의 실수 거듭제곱]]의 것이다. $n$은 자연수이다.

**할인 인자.** $d_0 = 1$이고 $d_1, \dots, d_n$이 양수인 $d = (d_0, \dots, d_n)$을 $n$시기의 **할인 인자**(discount factors)라 한다. $d_k$는 시각 $k$에 받을 $1$의 시각 $0$에서의 값이라는 뜻이고, 현금흐름 $(c_0, \dots, c_n)$의 값을 $\sum_{k=0}^{n} c_kd_k$로 정한다. 이자율 $i$ 하나를 모든 시기에 쓰는 것은 $d_k = (1 + i)^{-k}$인 경우이다.

**현물이율과 선도이율.** $1 \le k \le n$에서
$$
s_k = d_k^{-1/k} - 1, \qquad f_k = \frac{d_{k-1}}{d_k} - 1
$$
을 각각 $k$시기의 **현물이율**(spot rate)과 $k$번째 시기의 **선도이율**(forward rate)이라 한다. 둘 다 $-1$보다 크다.

다음이 성립한다.

1. (서로 바꾸기)
   - (i) $0 \le k \le n$에서 $d_k(1 + f_1) \cdots (1 + f_k) = 1$이다.
   - (ii) $1 \le k \le n$에서 $(1 + s_k)^k = (1 + f_1) \cdots (1 + f_k)$이다. 특히 $s_1 = f_1$이다.
   - (iii) $-1$보다 큰 실수 $f_1, \dots, f_n$마다 이것을 선도이율로 갖는 할인 인자가 정확히 하나 있고, $-1$보다 큰 실수 $s_1, \dots, s_n$마다 이것을 현물이율로 갖는 할인 인자가 정확히 하나 있다.
2. (음이 아닌 선도이율) 모든 $k$에서 $f_k \ge 0$인 것은 정확히 $d_0 \ge d_1 \ge \cdots \ge d_n$일 때이다.
3. (현물이율이 오르는 때) $1 \le k < n$이면 다음 셋은 서로 같은 말이다.
   - (가) $s_{k+1} \ge s_k$이다.
   - (나) $f_{k+1} \ge s_k$이다.
   - (다) $f_{k+1} \ge s_{k+1}$이다.

   세 부등호를 모두 $>$로 바꾸어도, 모두 $=$로 바꾸어도 서로 같은 말이다.
4. (액면가를 주는 이표) $1 \le m \le n$이라 하자. 시각 $1, \dots, m$에 $\gamma$씩 주고 시각 $m$에 $1$을 더 주는 현금흐름의 값이 $1$인 실수 $\gamma$는 정확히 하나 있고
   $$
   \begin{aligned}
   \gamma &= \frac{1 - d_m}{d_1 + \cdots + d_m} \\
   &= \frac{d_1f_1 + \cdots + d_mf_m}{d_1 + \cdots + d_m}
   \end{aligned}
   $$
   이다. 이 $\gamma$를 만기 $m$의 **액면 이표율**(par coupon rate)이라 한다. 액면 이표율은 $f_1, \dots, f_m$의 가중평균이므로 그 가운데 가장 작은 것 이상이고 가장 큰 것 이하이다.
5. (차례로 되찾기) $1 \le k \le j \le n$마다 실수 $a_{j,k}$가 있고 모든 $j$에서 $a_{j,j} \ne 0$이며 $p_1, \dots, p_n$이 실수라 하자. 모든 $j \in \{1, \dots, n\}$에서
   $$
   \sum_{k=1}^{j} a_{j,k}x_k = p_j
   $$
   인 실수 $x_1, \dots, x_n$은 정확히 하나 있고, $x_j = \bigl(p_j - \sum_{k=1}^{j-1} a_{j,k}x_k\bigr)/a_{j,j}$로 차례로 정해진다. 따라서 $j$번째 채권이 시각 $k \le j$에 $a_{j,k}$를 주고 그 뒤에는 주지 않으면, 채권 $n$개의 값 $p_1, \dots, p_n$이 할인 인자를 정한다.
:::

:::english
We use interest rates and cash flows. Let $n$ be a natural number.

**Discount factors.** A family $d = (d_0, \dots, d_n)$ with $d_0 = 1$ and $d_1, \dots, d_n > 0$ is called a family of **discount factors** for $n$ periods. Here $d_k$ stands for the value at time $0$ of $1$ received at time $k$, and the value of a cash flow $(c_0, \dots, c_n)$ is defined to be $\sum_{k=0}^{n} c_kd_k$. Using a single rate $i$ in all periods is the case $d_k = (1 + i)^{-k}$.

**Spot and forward rates.** For $1 \le k \le n$ the numbers $s_k = d_k^{-1/k} - 1$ and $f_k = d_{k-1}/d_k - 1$ are called the **spot rate** for $k$ periods and the **forward rate** of the $k$-th period. Both are greater than $-1$.

1. (Conversions)
   - (i) $d_k(1 + f_1) \cdots (1 + f_k) = 1$ for $0 \le k \le n$.
   - (ii) $(1 + s_k)^k = (1 + f_1) \cdots (1 + f_k)$ for $1 \le k \le n$. In particular $s_1 = f_1$.
   - (iii) For any reals $f_1, \dots, f_n > -1$ there is exactly one family of discount factors with these forward rates, and for any reals $s_1, \dots, s_n > -1$ there is exactly one with these spot rates.
2. (Nonnegative forward rates) $f_k \ge 0$ for all $k$ exactly when $d_0 \ge d_1 \ge \cdots \ge d_n$.
3. (When spot rates rise) For $1 \le k < n$ the following are equivalent: (a) $s_{k+1} \ge s_k$; (b) $f_{k+1} \ge s_k$; (c) $f_{k+1} \ge s_{k+1}$. They remain equivalent if all three inequality signs are replaced by $>$, or all three by $=$.
4. (Par coupon) Let $1 \le m \le n$. There is exactly one real $\gamma$ for which the cash flow paying $\gamma$ at each of the times $1, \dots, m$ and an additional $1$ at time $m$ has value $1$, namely $\gamma = (1 - d_m)/(d_1 + \cdots + d_m) = (d_1f_1 + \cdots + d_mf_m)/(d_1 + \cdots + d_m)$. It is called the **par coupon rate** of maturity $m$. Being a weighted mean of $f_1, \dots, f_m$, it lies between the smallest and the largest of them.
5. (Successive recovery) Let $a_{j,k}$ be reals for $1 \le k \le j \le n$ with $a_{j,j} \ne 0$ for all $j$, and let $p_1, \dots, p_n$ be reals. There is exactly one family of reals $x_1, \dots, x_n$ with $\sum_{k=1}^{j} a_{j,k}x_k = p_j$ for all $j \in \{1, \dots, n\}$, determined successively by $x_j = \bigl(p_j - \sum_{k=1}^{j-1} a_{j,k}x_k\bigr)/a_{j,j}$. Hence if the $j$-th bond pays $a_{j,k}$ at time $k \le j$ and nothing afterwards, the values $p_1, \dots, p_n$ of the $n$ bonds determine the discount factors.
:::

## 직관

할인 인자, 현물이율, 선도이율은 같은 정보를 적는 세 가지 방법입니다. 산을 오르는 길에 비유하면, $1/d_k$은 $k$번째 지점까지 오는 동안 곱해진 전체 배수이고, $1 + f_k$는 마지막 한 구간의 배수이며, $1 + s_k$는 모든 구간이 똑같았다면 한 구간이 가졌을 배수입니다. 그래서 $1 + s_k$는 $1 + f_1, \dots, 1 + f_k$의 곱의 $k$제곱근입니다.

(3)은 평균에 관한 상식과 같습니다. 새 구간의 배수가 지금까지의 평균 이상이면 평균은 내려가지 않고, 새 평균은 옛 평균과 새 값 사이에 있습니다.

(4)의 이표율은 만기까지의 선도이율을 할인 인자로 무게를 주어 평균한 것입니다. 모든 선도이율이 같으면 액면 이표율도 그 수입니다.

선도이율이라는 이름은 미래의 한 시기에 적용될 이율을 지금의 할인 인자에서 읽은 것이라는 뜻입니다. 나중에 실제로 나타날 이율을 예측한다는 뜻은 이 정의에 없습니다.

## 증명

:::idea
$1 + f_k = d_{k-1}/d_k$이므로 곱이 차례로 지워지고, $d_kf_k = d_{k-1} - d_k$이므로 합도 차례로 지워진다.
:::

:::hint
(3)에서는 $(1 + s_{k+1})^{k+1} = (1 + s_k)^k(1 + f_{k+1})$을 쓴다.
:::

:::proof
$1 + s_k = d_k^{-1/k} > 0$이고 $1 + f_k = d_{k-1}/d_k > 0$이다.

**(1)** (i) $k$에 관한 귀납법이다. $k = 0$이면 $d_0 = 1$이고 빈 곱은 $1$이다. $k \ge 1$이면 $d_k(1 + f_k) = d_{k-1}$이므로 [[finite-product-of-reals|실수의 유한 곱]]의 (1)에 의해 $d_k(1 + f_1) \cdots (1 + f_k) = d_{k-1}(1 + f_1) \cdots (1 + f_{k-1}) = 1$이다.

(ii) [[real-power|양수의 실수 거듭제곱]]의 (4)의 (iii)에 의해 $(1 + s_k)^k = d_k^{-1}$이고, (i)에 의해 이것은 오른쪽의 곱이다. $k = 1$이면 $s_1 = f_1$이다.

(iii) $f_k > -1$이 주어지면 $d_k = \bigl((1 + f_1) \cdots (1 + f_k)\bigr)^{-1}$로 둔다. 양수의 곱은 양수이므로 $d_k > 0$이고 $d_0 = 1$이며 $d_{k-1}/d_k = 1 + f_k$이다. (i)에 의해 이런 할인 인자는 이것뿐이다. $s_k > -1$이 주어지면 $d_k = (1 + s_k)^{-k}$으로 둔다. $s_k = d_k^{-1/k} - 1$과 $d_k = (1 + s_k)^{-k}$은 같은 말이므로(양수의 실수 거듭제곱의 (4)의 (iii)) 이런 할인 인자도 하나뿐이다.

**(2)** $d_k > 0$이므로 $f_k \ge 0$은 $d_{k-1} \ge d_k$와 같은 말이다.

**(3)** $u = 1 + s_k$, $v = 1 + s_{k+1}$, $g = 1 + f_{k+1}$로 두면 모두 양수이고 (1)의 (ii)에 의해 $v^{k+1} = u^kg$이다. 양수의 거듭제곱 $x^{k+1}$과 $x^k$은 $x$의 순증가함수이다(양수의 실수 거듭제곱의 (6)의 (ii)).

$v \ge u$인 것은 $v^{k+1} \ge u^{k+1}$, 곧 $u^kg \ge u^ku$인 것이고 이것은 $g \ge u$이다. 그러므로 (가)와 (나)는 같은 말이다. 또 $g/v = v^k/u^k$이므로 $g \ge v$인 것은 $v^k \ge u^k$, 곧 $v \ge u$인 것이다. 그러므로 (가)와 (다)는 같은 말이다. 이 논증은 $\ge$를 모두 $>$로 바꾸어도, 모두 $=$로 바꾸어도 그대로 성립한다.

**(4)** 그 현금흐름의 값은 $\gamma(d_1 + \cdots + d_m) + d_m$이다. $d_1 + \cdots + d_m > 0$이므로 이것이 $1$인 $\gamma$는 첫째 식 하나이다. $d_kf_k = d_{k-1} - d_k$이므로 [[telescoping-sum|망원 합]]의 (2)에 의해 $d_1f_1 + \cdots + d_mf_m = d_0 - d_m = 1 - d_m$이다. 이것이 둘째 식이다. 무게 $d_k/(d_1 + \cdots + d_m)$은 양수이고 합이 $1$이므로, $f_1, \dots, f_m$의 가장 작은 것과 가장 큰 것을 각각 $\alpha$, $\beta$라 하면 $\alpha \le \gamma \le \beta$이다.

**(5)** $j$번째 식은 $a_{j,j} \ne 0$이므로 $x_j = \bigl(p_j - \sum_{k=1}^{j-1} a_{j,k}x_k\bigr)/a_{j,j}$와 같은 말이고, 오른쪽은 $x_1, \dots, x_{j-1}$로 정해진다. $j$에 관한 귀납법으로 $x_1, \dots, x_n$은 정확히 하나 있다. 할인 인자 $d_1, \dots, d_n$은 채권의 값의 정의에 의해 이 식들을 만족하므로 그 하나뿐인 해이다.
:::

## 예시와 반례

:::example[현물이율이 오르다가 내리는 할인 인자]
$d = (1,\ 4/5,\ 1/2,\ 2/5)$라 합시다. 선도이율은 $f_1 = 1/4$, $f_2 = 3/5$, $f_3 = 1/4$입니다. $1 + s_2 = \sqrt{2}$이므로 $s_2$는 $0.414$쯤이고 $s_1 = 1/4$보다 큽니다. $f_3 = 1/4 < s_2$이므로 (3)에 의해 $s_3 < s_2$입니다. 실제로 $1 + s_3 = (5/2)^{1/3}$은 $1.357$쯤입니다(반올림한 값).
:::

:::example[채권 두 개에서 할인 인자 되찾기]
시각 $1$에 $105$를 주는 채권의 값이 $100$이고, 시각 $1$에 $10$, 시각 $2$에 $110$을 주는 채권의 값이 $105$라 합시다. $d_1 = 100/105 = 20/21$이고 $d_2 = (105 - 200/21)/110 = 401/462$입니다. $d_2$는 $0.868$쯤입니다(반올림한 값).
:::

:::counterexample[되찾은 수가 양수가 아닌 경우]
(5)는 $x_k$가 양수라고 말하지 않습니다. 시각 $1$에 $1$을 주는 채권의 값이 $1$이고, 시각 $1$과 $2$에 $1$씩 주는 채권의 값이 $1/2$이면 $x_1 = 1$, $x_2 = -1/2$입니다. 이 두 값을 함께 주는 할인 인자는 없습니다.
:::

## 확인 질문

:::check[선도이율이 모두 양수이면 현물이율은 시기가 길수록 커질까요?]
그렇지 않을 수 있습니다. $f_1 = 1/2$, $f_2 = 1/10$이면 둘 다 양수이지만 $f_2 < s_1 = 1/2$이므로 (3)에 의해 $s_2 < s_1$입니다. 선도이율의 부호가 정하는 것은 할인 인자가 줄어든다는 것입니다.
:::

:::check[할인 인자가 (1, 1, 1) 이면 만기 2 의 액면 이표율은 얼마일까요?]
$(1 - 1)/(1 + 1) = 0$입니다. 선도이율이 모두 $0$이므로 가중평균도 $0$입니다.
:::
