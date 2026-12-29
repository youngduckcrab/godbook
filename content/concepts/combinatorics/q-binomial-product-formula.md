---
title: q-이항계수의 곱셈 공식
title_en: Product formula for q-binomial coefficients
aliases: [q-이항계수의 몫 꼴, q-이항계수의 계승 꼴, product formula for q-binomial coefficients, quotient formula for Gaussian binomials]
kind: theorem
field: combinatorics
msc: ["05A30", "11B65"]
level: undergrad
summary: 이항계수를 계승의 몫으로 쓰는 공식의 q-판을 나눗셈이 없는 곱의 등식으로 증명한다. 이웃한 q-이항계수 사이의 등식과, 나눌 수 있는 환에서의 몫 꼴, 1 − Q 의 거듭제곱을 떼어 낸 꼴을 함께 얻는다.
requires: [mathematical-induction, integral-domain, field, finite-products-in-a-commutative-ring, invertible-formal-power-series, q-shifted-factorial, q-binomial-coefficient, q-pascal-identities]
proof: full
sources:
  - ref: grinberg-introduction-to-algebraic-combinatorics
    loc: "4.4.3. Basic properties, Theorem 4.4.13, Remark 4.4.14, Definition 4.4.15, p. 257, Remark 4.4.16, Theorem 4.4.17, p. 258; A.3.4. q-binomial coefficients, Exercise A.3.4.1 (c), (d), p. 552, Exercise A.3.4.16, p. 558; 6.1. Cancellations in alternating sums, Example 6.1.5, p. 323, Theorem 6.1.7, p. 331; A.5.1. Cancellations in alternating sums, Exercise A.5.1.4 (a), p. 587"
    checked: original
    note: "(1)의 (ii)가 출처 Theorem 4.4.13 (a), (3)이 (b)이다. 출처는 ℤ 위의 형식적 멱급수환이나 ℚ 위의 유리함수체에서 몫으로 적고, 아무 환의 원소를 넣을 때에는 분모가 없는 (a)가 편하다고 적는다. 증명은 Exercise A.3.4.1 (c)로 남기며 n 에 대한 귀납을 쓰라고 한다. (4)의 1 + Q + ⋯ + Q^{i−1} 을 출처는 'q-integer' [i]_q 라 부르고 그 곱을 'q-factorial' 이라 부른다. (4)는 Remark 4.4.16 의 등식 (1 − q)(q^0 + ⋯ + q^{n−1}) = 1 − q^n 을 곱한 것이고, 출처 Theorem 4.4.17 은 그 기호로 쓴 몫 꼴이다. 이 항목은 이 두 이름과 기호를 쓰지 않는다. Exercise A.3.4.16 (p. 558)은 1 의 p제곱근에서의 값을 다루며, 반례 '분모가 0이 되는 원소에서의 값'과 같은 상황이다. 출처 Example 6.1.5 는 그 반례와 같은 n = 4, k = 2, q = −1 의 값을 셈한다. Theorem 6.1.7(q-Lucas)과 Exercise A.5.1.4 (a)는 원시 d제곱근에서의 값을 다루고, 뒤의 것은 둘째 확인 질문의 결론을 소수가 아닌 d 에서도 묻는다. 그 문제의 힌트에 있는 등식이 (2)의 (iii)의 몫 꼴이다. 예시 '$n = 4$, $k = 2$의 곱을 직접 확인하기'의 몫도 Example 6.1.5 에 있다."
  - ref: afp-partitions-and-q-series
    loc: "qbinomial_qfact_lemma, Combinatorial_Q_Analogues/Q_Analogues.thy:540; qbinomial_rec2, qbinomial_rec3, qbinomial_rec4, 같은 파일:614, 637, 646; qbinomial_conv_qpochhammer, 같은 파일:1225"
    checked: original
    note: "540 행은 분모를 곱한 꼴의 등식이고 1225 행은 (q; q)_n 의 몫으로 쓴 꼴이다. 614, 637, 646 행은 차례로 (2)의 (ii), (iii), (i)을 |q| ≠ 1 인 q 에서 몫으로 적은 것이다."
  - ref: gasper-q-series-lecture-notes
    loc: "1.3 Related formulas, (1.3.4), p. 6"
    checked: original
    note: "(3)의 (ii)의 식을 q-이항계수의 정의로 삼는다."
  - ref: etingof-lie-groups
    loc: "47.1. Grassmannians, Proposition 47.1, p. 246"
    checked: original
    note: "직사각형에 드는 분할을 센 다항식이 (4)의 g_i 들의 곱의 몫과 같다는 명제이다. 출처는 q-이항정리의 역원 꼴에서 얻는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$S$는 단위원을 갖는 가환환이고 $Q \in S$이다. q-이항계수의 값 $\genfrac{[}{]}{0pt}{}{n}{k}_{Q}$는 [[q-binomial-coefficient|q-이항계수]]의 것이다. $x \in S$와 $0$ 이상인 정수 $n$에 대한 $(x; Q)_n$은 [[q-shifted-factorial|q-포흐하머 기호]]의 것이고, 특히
$$
\begin{aligned}
&(Q; Q)_n \\
&\quad = (1 - Q)(1 - Q^2) \cdots (1 - Q^n)
\end{aligned}
$$
이다($n = 0$이면 빈 곱 $1$이다). $n$은 $0$ 이상인 정수이고 $k$는 정수이다.

1. (곱의 등식) $0 \le k \le n$이라 하자.
   - (i) $(Q; Q)_n = \genfrac{[}{]}{0pt}{}{n}{k}_{Q}\, (Q; Q)_k\, (Q; Q)_{n-k}$이다.
   - (ii) $\genfrac{[}{]}{0pt}{}{n}{k}_{Q}\, (Q; Q)_k = (1 - Q^{n-k+1})(1 - Q^{n-k+2}) \cdots (1 - Q^n)$이다. 오른쪽은 길이 $k$인 열의 곱이다.
2. (이웃한 q-이항계수)
   - (i) $0 \le k \le n + 1$이면 $(1 - Q^k) \genfrac{[}{]}{0pt}{}{n}{k}_{Q} = (1 - Q^{n-k+1}) \genfrac{[}{]}{0pt}{}{n}{k-1}_{Q}$이다.
   - (ii) $n \ge 1$이고 $0 \le k \le n$이면 $(1 - Q^{n-k}) \genfrac{[}{]}{0pt}{}{n}{k}_{Q} = (1 - Q^n) \genfrac{[}{]}{0pt}{}{n-1}{k}_{Q}$이다.
   - (iii) $n \ge 1$이고 $0 \le k \le n$이면 $(1 - Q^k) \genfrac{[}{]}{0pt}{}{n}{k}_{Q} = (1 - Q^n) \genfrac{[}{]}{0pt}{}{n-1}{k-1}_{Q}$이다.
3. (몫의 꼴) $0 \le k \le n$이라 하자.
   - (i) $S$가 [[integral-domain|정역]]이고 $1 \le i \le n$인 모든 정수 $i$에서 $Q^i \ne 1$이면, $(Q; Q)_k (Q; Q)_{n-k} \ne 0$이고 $\genfrac{[}{]}{0pt}{}{n}{k}_{Q}$는 $(Q; Q)_n = x\,(Q; Q)_k (Q; Q)_{n-k}$인 $S$의 원소 $x$ 가운데 하나뿐인 것이다.
   - (ii) $(Q; Q)_k$와 $(Q; Q)_{n-k}$가 $S$의 가역원이면
     $$
     \begin{aligned}
     &\genfrac{[}{]}{0pt}{}{n}{k}_{Q} \\
     &\quad = (Q; Q)_n (Q; Q)_k^{-1} \\
     &\qquad \cdot (Q; Q)_{n-k}^{-1}
     \end{aligned}
     $$
     이다. $S$가 형식적 멱급수환 $R[[{q}]]$($R$은 단위원을 갖는 가환환)이고 $Q = q$이면 이 조건은 언제나 성립한다.
4. ($1 - Q$의 거듭제곱 떼기) $1 \le i \le n$에서 $g_i = \sum_{j=0}^{i-1} Q^j$로 두면 $(Q; Q)_n = (1 - Q)^n\, g_1 g_2 \cdots g_n$이다.
:::

:::english
$S$ is a commutative ring with identity and $Q \in S$. The values $\genfrac{[}{]}{0pt}{}{n}{k}_{Q}$ are as in the entry on q-binomial coefficients. For $x \in S$ and an integer $n \ge 0$, $(x; Q)_n$ is as in the entry on q-shifted factorials; in particular
$$
\begin{aligned}
&(Q; Q)_n \\
&\quad = (1 - Q)(1 - Q^2) \cdots (1 - Q^n)
\end{aligned}
$$
(the empty product $1$ if $n = 0$). $n$ is an integer with $n \ge 0$ and $k$ is an integer.

1. (Product identities) Let $0 \le k \le n$.
   - (i) $(Q; Q)_n = \genfrac{[}{]}{0pt}{}{n}{k}_{Q}\, (Q; Q)_k\, (Q; Q)_{n-k}$.
   - (ii) $\genfrac{[}{]}{0pt}{}{n}{k}_{Q}\, (Q; Q)_k = (1 - Q^{n-k+1})(1 - Q^{n-k+2}) \cdots (1 - Q^n)$, where the right-hand side is the product of a sequence of length $k$.
2. (Neighbouring q-binomial coefficients)
   - (i) If $0 \le k \le n + 1$, then $(1 - Q^k) \genfrac{[}{]}{0pt}{}{n}{k}_{Q} = (1 - Q^{n-k+1}) \genfrac{[}{]}{0pt}{}{n}{k-1}_{Q}$.
   - (ii) If $n \ge 1$ and $0 \le k \le n$, then $(1 - Q^{n-k}) \genfrac{[}{]}{0pt}{}{n}{k}_{Q} = (1 - Q^n) \genfrac{[}{]}{0pt}{}{n-1}{k}_{Q}$.
   - (iii) If $n \ge 1$ and $0 \le k \le n$, then $(1 - Q^k) \genfrac{[}{]}{0pt}{}{n}{k}_{Q} = (1 - Q^n) \genfrac{[}{]}{0pt}{}{n-1}{k-1}_{Q}$.
3. (Quotient form) Let $0 \le k \le n$.
   - (i) If $S$ is an integral domain and $Q^i \ne 1$ for every integer $i$ with $1 \le i \le n$, then $(Q; Q)_k (Q; Q)_{n-k} \ne 0$, and $\genfrac{[}{]}{0pt}{}{n}{k}_{Q}$ is the only element $x$ of $S$ with $(Q; Q)_n = x\,(Q; Q)_k (Q; Q)_{n-k}$.
   - (ii) If $(Q; Q)_k$ and $(Q; Q)_{n-k}$ are units of $S$, then
     $$
     \begin{aligned}
     &\genfrac{[}{]}{0pt}{}{n}{k}_{Q} \\
     &\quad = (Q; Q)_n (Q; Q)_k^{-1} \\
     &\qquad \cdot (Q; Q)_{n-k}^{-1} .
     \end{aligned}
     $$
     If $S$ is the ring $R[[{q}]]$ of formal power series ($R$ a commutative ring with identity) and $Q = q$, this condition always holds.
4. (Taking out powers of $1 - Q$) If $g_i = \sum_{j=0}^{i-1} Q^j$ for $1 \le i \le n$, then $(Q; Q)_n = (1 - Q)^n\, g_1 g_2 \cdots g_n$.
:::

## 직관

이항계수에는 $k!\,(n - k)!\,C(n, k) = n!$이라는 등식이 있습니다. (1)의 (i)은 계승 $n!$의 자리에 $(Q; Q)_n$을 놓은 것입니다. $1 \cdot 2 \cdots n$의 인수 $i$가 $1 - Q^i$로 바뀌었다고 보면 됩니다. (4)가 그 까닭을 보여 줍니다. $1 - Q^i$에서 $1 - Q$를 하나 떼면 $1 + Q + \cdots + Q^{i-1}$이 남고, 이것은 $Q = 1$에서 $i$가 되는 다항식입니다.

등식을 몫이 아니라 곱으로 적은 데에는 까닭이 있습니다. $1 - Q^i$가 $0$이거나 나눌 수 없는 원소인 환이 많기 때문입니다. 곱의 꼴은 모든 가환환의 모든 원소에서 성립하고, 나눌 수 있는 곳에서는 (3)으로 몫의 꼴을 되찾습니다. 유한체의 원소의 개수를 $Q$로 넣는 경우에는 $Q$가 $2$ 이상인 정수이므로 (3)의 (i)을 쓸 수 있습니다.

(2)는 표에서 이웃한 칸으로 옮겨 가는 비율입니다. 두 파스칼 등식이 $q$의 거듭제곱을 서로 다른 항에 붙이기 때문에, 둘을 함께 쓰면 칸 하나를 지우고 두 칸 사이의 관계만 남길 수 있습니다.

## 증명

:::idea
(1)의 (i)은 둘째 q-파스칼 등식을 쓰는 귀납이다. (2)는 두 q-파스칼 등식에서 한 항을 지우면 나온다. 여기까지는 나눗셈이나 소거를 쓰지 않으므로 아무 환에서나 성립한다.
:::

:::hint
$(Q; Q)_{n+1-k} = (Q; Q)_{n-k}(1 - Q^{n+1-k})$이다. $Q^k(1 - Q^{n+1-k}) + (1 - Q^k)$는 얼마인가?
:::

:::hint
(2)의 (ii)를 보이려면 $n - 1$에서 $n$으로 가는 두 점화식에서 $\genfrac{[}{]}{0pt}{}{n-1}{k-1}_{Q}$를 지운다.
:::

:::proof
[[q-pascal-identities|q-파스칼 등식]]의 (1)을 [[q-binomial-coefficient|q-이항계수]]의 (1)의 (ii)로 옮기면, $0 \le k \le n + 1$일 때 $S$에서
$$
\begin{aligned}
\text{(가)}\quad &\genfrac{[}{]}{0pt}{}{n+1}{k}_{Q} = \genfrac{[}{]}{0pt}{}{n}{k}_{Q} \\
&\qquad + Q^{n+1-k} \genfrac{[}{]}{0pt}{}{n}{k-1}_{Q}, \\
\text{(나)}\quad &\genfrac{[}{]}{0pt}{}{n+1}{k}_{Q} = Q^{k} \genfrac{[}{]}{0pt}{}{n}{k}_{Q} \\
&\qquad + \genfrac{[}{]}{0pt}{}{n}{k-1}_{Q}
\end{aligned}
$$
이다. 지수는 모두 $0$ 이상이다. 곱의 계산에는 [[finite-products-in-a-commutative-ring|가환환의 유한 곱]]의 (2)–(6)을 쓴다.

**(1)의 (i)의 증명.** $n$에 대한 [[mathematical-induction|귀납법]]으로 $0 \le k \le n$인 모든 $k$에서 성립함을 보인다. $n = 0$이면 양쪽이 $1$이다. $n$에서 성립한다고 하자. $k = 0$이거나 $k = n + 1$이면 $\genfrac{[}{]}{0pt}{}{n+1}{k}_{Q} = 1$이고 $(Q; Q)_0 = 1$이므로 $n + 1$에서 성립한다. $1 \le k \le n$이라 하자. $(Q; Q)_{n+1-k} = (Q; Q)_{n-k}(1 - Q^{n+1-k})$이고 $(Q; Q)_k = (Q; Q)_{k-1}(1 - Q^k)$이므로 (나)와 귀납 가정에 의해
$$
\begin{aligned}
&\genfrac{[}{]}{0pt}{}{n+1}{k}_{Q} (Q; Q)_k (Q; Q)_{n+1-k} \\
&\quad = Q^k (1 - Q^{n+1-k}) (Q; Q)_n \\
&\qquad + (1 - Q^k) (Q; Q)_n \\
&\quad = (1 - Q^{n+1}) (Q; Q)_n \\
&\quad = (Q; Q)_{n+1}
\end{aligned}
$$
이다. 첫 등호에서 첫 항은 $\genfrac{[}{]}{0pt}{}{n}{k}_{Q}(Q; Q)_k (Q; Q)_{n-k} = (Q; Q)_n$을, 둘째 항은 $\genfrac{[}{]}{0pt}{}{n}{k-1}_{Q}(Q; Q)_{k-1}(Q; Q)_{n-(k-1)} = (Q; Q)_n$을 쓴 것이다.

**(2)의 증명.** (i) (가)에서 (나)를 빼면 $(1 - Q^k) \genfrac{[}{]}{0pt}{}{n}{k}_{Q} - (1 - Q^{n+1-k}) \genfrac{[}{]}{0pt}{}{n}{k-1}_{Q} = 0$이다.

(ii), (iii) $n \ge 1$, $0 \le k \le n$이라 하고 $u = \genfrac{[}{]}{0pt}{}{n}{k}_{Q}$, $v = \genfrac{[}{]}{0pt}{}{n-1}{k}_{Q}$, $w = \genfrac{[}{]}{0pt}{}{n-1}{k-1}_{Q}$로 쓴다. (가)와 (나)를 $n - 1$에 쓰면 $u = v + Q^{n-k} w$이고 $u = Q^k v + w$이다. 둘째 식의 $w = u - Q^k v$를 첫 식에 넣으면 $u = v + Q^{n-k} u - Q^n v$, 곧 (ii)이다. 첫 식의 $v = u - Q^{n-k} w$를 둘째 식에 넣으면 $u = Q^k u - Q^n w + w$, 곧 (iii)이다.

**(1)의 (ii)의 증명.** $k$에 대한 귀납법으로 $k \le n$인 모든 $n$에서 성립함을 보인다. $k = 0$이면 양쪽이 $1$이다. $1 \le k \le n$이고 $k - 1$에서 성립한다고 하자. (2)의 (iii)에 의해
$$
\begin{aligned}
&\genfrac{[}{]}{0pt}{}{n}{k}_{Q} (Q; Q)_k \\
&\quad = (1 - Q^k) \genfrac{[}{]}{0pt}{}{n}{k}_{Q} (Q; Q)_{k-1} \\
&\quad = (1 - Q^n) \genfrac{[}{]}{0pt}{}{n-1}{k-1}_{Q} (Q; Q)_{k-1}
\end{aligned}
$$
이고, 귀납 가정에 의해 $\genfrac{[}{]}{0pt}{}{n-1}{k-1}_{Q} (Q; Q)_{k-1}$은 $(1 - Q^{n-k+1}) \cdots (1 - Q^{n-1})$이다($k = 1$이면 빈 곱이다). 여기에 $1 - Q^n$을 곱하면 된다.

**(3)의 증명.** (i) $1 \le i \le n$에서 $1 - Q^i \ne 0$이므로 가환환의 유한 곱의 (7)에 의해 $(Q; Q)_k \ne 0$이고 $(Q; Q)_{n-k} \ne 0$이며, 정역에서 그 곱도 $0$이 아니다. (1)의 (i)에 의해 $\genfrac{[}{]}{0pt}{}{n}{k}_{Q}$는 등식을 만족하고, 정역에서는 $0$이 아닌 원소를 소거할 수 있으므로(정역의 (1)) 그런 원소는 하나뿐이다. (ii) (1)의 (i)의 양쪽에 두 [[field|역원]]을 곱한다. $R[[{q}]]$에서 $(q; q)_k$의 상수항은 $1$이므로 [[invertible-formal-power-series|형식적 멱급수의 역원]]의 (1)에 의해 가역원이다.

**(4)의 증명.** 가환환의 유한 곱의 (11)의 (i)에 의해 $1 - Q^i = (1 - Q) g_i$이다. 항별 곱의 등식 (5)에 의해 곱은 $(1 - Q)^n g_1 \cdots g_n$이다.
:::

## 예시와 반례

:::example[$n = 4$, $k = 2$의 곱을 직접 확인하기]
(1)의 (ii)에 의해 $\genfrac{[}{]}{0pt}{}{4}{2}(1 - q)(1 - q^2) = (1 - q^3)(1 - q^4)$이어야 합니다. $1 - q^4 = (1 - q^2)(1 + q^2)$이고 $1 - q^3 = (1 - q)(1 + q + q^2)$이므로 오른쪽은 $(1 - q)(1 - q^2)$에 $(1 + q^2)(1 + q + q^2)$을 곱한 것입니다. 실제로
$$
\begin{aligned}
&(1 + q^2)(1 + q + q^2) \\
&\quad = 1 + q + 2q^2 + q^3 + q^4
\end{aligned}
$$
이어서 상자에 드는 분할을 센 결과와 같습니다.
:::

:::counterexample[분모가 0이 되는 원소에서의 값]
$S = \mathbb{Z}$, $Q = -1$이면 $Q^2 = 1$이므로 $(Q; Q)_2 = 2 \cdot 0 = 0$입니다. $n = 4$, $k = 2$에서 (1)의 (i)은 $0 = \genfrac{[}{]}{0pt}{}{4}{2}_{-1} \cdot 0$이 되어 참이지만 값을 알려 주지 않습니다. 값 자체는 정의로 정해져 있습니다. $1 - 1 + 2 - 1 + 1 = 2$입니다. (3)의 (i)에서 $Q^i \ne 1$이라는 가정을 뺄 수 없는 예입니다.
:::

## 확인 질문

:::check[$Q = 2$에서 $n = 4$, $k = 2$의 값을 몫으로 셈하면?]
(1)의 (ii)와 (3)의 (i)에 의해 $(1 - 2^3)(1 - 2^4)$를 $(1 - 2)(1 - 2^2)$로 나눈 몫입니다. $(-7)(-15) = 105$이고 $(-1)(-3) = 3$이므로 $35$입니다. 다항식에 $2$를 넣어도 $1 + 2 + 8 + 8 + 16 = 35$입니다.
:::

:::check[$n$이 소수 $p$이고 $1 \le k \le p - 1$일 때, 이항계수 $C(p, k)$가 $p$로 나누어떨어지는 것과 닮은 사실이 있는가?]
(2)의 (iii)을 $n = p$에 쓰면 $1 - Q^p$가 $(1 - Q^k) \genfrac{[}{]}{0pt}{}{p}{k}_{Q}$를 나눕니다. $S$가 정역이고 $Q \ne 1$이며 $Q^p = 1$이라 합시다. 그러면 $1 \le k \le p - 1$인 $k$에서 $Q^k \ne 1$입니다. $k$와 $p$가 서로소여서 $Q^k = 1$과 $Q^p = 1$이 함께 성립하면 $Q = 1$이 되기 때문입니다. 따라서 $(1 - Q^k) \genfrac{[}{]}{0pt}{}{p}{k}_{Q} = 0$에서 $\genfrac{[}{]}{0pt}{}{p}{k}_{Q} = 0$을 얻습니다. $p$로 나누어떨어진다는 말의 자리에 이런 $Q$에서 값이 $0$이라는 말이 들어옵니다.
:::
