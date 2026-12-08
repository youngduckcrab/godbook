---
title: 연분수의 뒤집기 공식
title_en: Reversal Formula for Continued Fractions
aliases: [뒤집기 공식, 연분수의 뒤집기, 항을 거꾸로 늘어놓은 연분수, 앞에 항을 붙인 연분수, reversal formula, reversed continued fraction, mirror formula]
kind: theorem
field: number-theory
msc: ["11A55"]
level: undergrad
summary: 유한 연분수 a₀, …, aₖ(a₀ > 0)의 항을 거꾸로 늘어놓은 aₖ, …, a₀ 의 분자·분모는 원래 것의 pₖ, qₖ, pₖ₋₁, qₖ₋₁ 을 바꿔 놓은 것이고, 따라서 pₖ/pₖ₋₁ = [aₖ; aₖ₋₁, …, a₀], qₖ/qₖ₋₁ = [aₖ; aₖ₋₁, …, a₁] 이다. 앞에 항 c 를 붙인 연분수의 분자·분모 공식과, a₀ = 0 일 때의 꼴을 함께 진술한다.
requires: [prime-number, well-ordering-principle, even-and-odd, mathematical-induction, real-number-arithmetic, real-order-axioms, order-properties-of-reals, finite-continued-fraction, continued-fraction-convergents]
proof: full
sources:
  - ref: stein-elementary-number-theory
    loc: 5.8절 Exercises, 5.1 (p.121)
    checked: original
    note: "연습문제 5.1 은 c_n = p_n/q_n 이 [a0, a1, …, an] 의 n번째 수렴분수이고 a0 > 0 일 때 [an, a_{n−1}, …, a1, a0] = pn/p_{n−1} 이고 [an, a_{n−1}, …, a2, a1] = qn/q_{n−1} 임을 보이라고 하며, 힌트로 pn/p_{n−1} = an + p_{n−2}/p_{n−1} = an + 1/(p_{n−1}/p_{n−2}) 를 적는다. 이 항목의 (3)의 (i)(ii)가 그 두 식이다. 이 항목은 힌트의 귀납 대신 (1)의 앞에 항을 붙이는 공식에서 (2)를 얻고 (2)에서 (3)을 얻는다. 연습문제는 n ≥ 1 을 따로 말하지 않는데, n = 0 이면 첫 식의 우변 p_0/p_{−1} = a_0 은 [a_0] 과 같고 둘째 식의 좌변은 항이 없는 연분수가 되어 뜻이 없다. 이 항목은 (3)을 k ≥ 1 에서 진술한다. 반례 '첫 항이 $0$인 $[0; 2, 3]$에서 $p_1/p_0$' 는 연습문제의 조건 a0 > 0 이 빠질 때를 보인다."
  - ref: oi-wiki-continued-fraction-pell
    loc: "连分数, 渐近分数 절, 连项式 소절의 反序定理와 倒数定理, continued-fraction.md:394–432; 递推关系 소절, continued-fraction.md:170–199; 连项式 소절, 231–281"
    checked: original
    note: "反序定理(396–406행)는 실수 x = [a_0, a_1, a_2, …] > 0 의 수렴분수에 대하여 p_k/p_{k−1} = [a_k, a_{k−1}, …, a_1, a_0], q_k/q_{k−1} = [a_k, a_{k−1}, …, a_1] 을 진술하고, a_0 = 0 이고 k ≥ 2 이면 첫 연분수를 [a_k, a_{k−1}, …, a_2] 로 읽으라고 적는다(406행). 이 항목의 (3)의 (i)(ii)(iii)이 그 셋이다. 예 '첫 항이 $0$인 $[0; 2, 5, 3]$' 은 406행의 a_0 = 0 인 경우를 수에 대어 본 것이고, 반례 '첫 항이 $0$인 $[0; 2, 3]$에서 $p_1/p_0$' 은 406행이 제외하는 k = 1 의 경우이다. 증명(408–425행)은 연항식(连项式) K 의 대칭성 K(a_1, …, a_k) = K(a_k, …, a_1) 을 쓴다. 이 항목은 연항식을 정의하지 않고 (1), (2)의 분자·분모 공식으로 같은 것을 보인다. 倒数定理(427–432행)는 x > 0 의 수렴분수의 역수가 x^{−1} 의 수렴분수라는 것을 x^{−1} = [0, a_0, a_1, …] 로 보이며, 증명은 x 의 초기값 x_{−2} = 0/1, x_{−1} = 1/0 과 y = x^{−1} 의 초기값을 맞대어 'x_k = y_{k+1}^{−1}' 을 얻는다. 이것은 이 항목의 (1)에 c = 0 을 넣어 p^c_{k+1} = q^d_k, q^c_{k+1} = p^d_k 를 얻는 것과 같은 내용이다. 170–199행은 행렬 M(a) = (a 1; 1 0) 의 곱 M(a_0)⋯M(a_k) 가 (p_k p_{k−1}; q_k q_{k−1}) 라는 것으로 점화식을 보이고, 连项式의 对称性의 증명(268–275행)은 이 곱을 전치하면 항을 거꾸로 곱한 것이 된다는 것을 쓴다. 이 항목의 (2)는 그것과 같은 내용이다. 237–241행은 p_k = K(a_0, …, a_k), q_k = K(a_1, …, a_k) 라고 적고, 277–281행은 대칭성에서 거꾸로 쓴 점화식 K(a_0, …, a_n) = a_0 K(a_1, …, a_n) + K(a_2, …, a_n) 을 얻으며, 둘을 합친 것이 이 항목의 (1)에서 c = a_0 인 경우와 같은 내용이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
실수의 계산과 순서는 [[real-number-arithmetic|실수의 계산 법칙]], [[real-order-axioms|실수의 순서 공리]], [[order-properties-of-reals|실수의 순서의 성질]]의 것이고, 유한 연분수와 그 값 $[a_0; a_1, \dots, a_n]$, 항, 유한 단순 연분수는 [[finite-continued-fraction|유한 연분수]]의 것이며, $p_k$, $q_k$와 수렴분수는 [[continued-fraction-convergents|수렴분수와 점화식]]의 것이다. 아래에서 두 유한 연분수의 $p$, $q$를 함께 쓸 때는 위첨자로 어느 연분수의 것인지 밝힌다.

1. (앞에 항을 붙이기) $n$을 $0$ 이상인 정수, $d_0, d_1, \dots, d_n$을 $0 \le k \le n$인 모든 $k$에서 $d_k > 0$인 유한 연분수라 하고, 그 $p$, $q$를 $p^{d}_k$, $q^{d}_k$로 쓰자. 실수 $c$에 대하여 열 $c, d_0, d_1, \dots, d_n$(항이 $n + 2$개)은 유한 연분수이고, 그 $p$, $q$를 $p^{c}_k$, $q^{c}_k$($-1 \le k \le n + 1$)로 쓰면 $-1 \le k \le n$인 모든 $k$에서
   $$
   \begin{aligned}
   p^{c}_{k+1} &= c\, p^{d}_k + q^{d}_k, \\
   q^{c}_{k+1} &= p^{d}_k
   \end{aligned}
   $$
   이다.
2. (항을 거꾸로 늘어놓기) $k$를 $0$ 이상인 정수, $a_0, a_1, \dots, a_k$를 유한 연분수라 하고, $k \ge 1$이면 $a_0 > 0$이라 하자. 그 $p$, $q$를 $p_j$, $q_j$로 쓴다. $0 \le j \le k$에서 $b_j = a_{k-j}$로 두면 $b_0, b_1, \dots, b_k$(곧 $a_k, a_{k-1}, \dots, a_0$)는 유한 연분수이고, 그 $p$, $q$를 $p^{b}_j$, $q^{b}_j$로 쓰면
   $$
   \begin{aligned}
   p^{b}_k &= p_k, \quad & q^{b}_k &= p_{k-1}, \\
   p^{b}_{k-1} &= q_k, \quad & q^{b}_{k-1} &= q_{k-1}
   \end{aligned}
   $$
   이다.
3. (뒤집기 공식) $m$을 $0$ 이상인 정수, $a_0, a_1, \dots, a_m$을 유한 연분수, $p_j$, $q_j$를 그 수렴분수의 분자와 분모라 하고, $1 \le k \le m$이라 하자.
   - (i) $a_0 > 0$이면 $p_{k-1} > 0$이고
     $$
     \frac{p_k}{p_{k-1}} = [a_k; a_{k-1}, \dots, a_1, a_0]
     $$
     이다.
   - (ii) $q_{k-1} > 0$이고
     $$
     \frac{q_k}{q_{k-1}} = [a_k; a_{k-1}, \dots, a_1]
     $$
     이다. $k = 1$이면 우변은 $[a_1;] = a_1$이다.
   - (iii) $a_0 = 0$이고 $k \ge 2$이면 $p_{k-1} > 0$이고
     $$
     \frac{p_k}{p_{k-1}} = [a_k; a_{k-1}, \dots, a_2]
     $$
     이다. $k = 2$이면 우변은 $[a_2;] = a_2$이다.
   - (iv) $a_0, \dots, a_m$이 유한 단순 연분수이고 $a_0 \ge 1$이면 $a_k, a_{k-1}, \dots, a_0$은 유한 단순 연분수이다. $a_0, \dots, a_m$이 유한 단순 연분수이면 $a_k, a_{k-1}, \dots, a_1$도 유한 단순 연분수이다.
:::

:::english
Arithmetic and order of real numbers are as in the entries on the arithmetic of real numbers, the order axioms and the order properties of real numbers, finite continued fractions, their values $[a_0; a_1, \dots, a_n]$, terms and finite simple continued fractions are as in the entry on finite continued fractions, and $p_k$, $q_k$ and convergents are as in the entry on convergents. When the $p$, $q$ of two finite continued fractions appear together, a superscript says which one they belong to.

1. (Prepending a term) Let $n$ be an integer $\ge 0$ and $d_0, d_1, \dots, d_n$ a finite continued fraction with $d_k > 0$ for every $0 \le k \le n$, with numbers $p^{d}_k$, $q^{d}_k$. For a real number $c$, the sequence $c, d_0, d_1, \dots, d_n$ ($n + 2$ terms) is a finite continued fraction, and writing $p^{c}_k$, $q^{c}_k$ ($-1 \le k \le n + 1$) for its numbers, we have $p^{c}_{k+1} = c\, p^{d}_k + q^{d}_k$ and $q^{c}_{k+1} = p^{d}_k$ for every $-1 \le k \le n$.
2. (Reversing the terms) Let $k$ be an integer $\ge 0$ and $a_0, a_1, \dots, a_k$ a finite continued fraction, with $a_0 > 0$ if $k \ge 1$, and numbers $p_j$, $q_j$. Put $b_j = a_{k-j}$ for $0 \le j \le k$. Then $b_0, b_1, \dots, b_k$ (that is, $a_k, a_{k-1}, \dots, a_0$) is a finite continued fraction, and its numbers satisfy $p^{b}_k = p_k$, $q^{b}_k = p_{k-1}$, $p^{b}_{k-1} = q_k$, $q^{b}_{k-1} = q_{k-1}$.
3. (Reversal formula) Let $m$ be an integer $\ge 0$, $a_0, a_1, \dots, a_m$ a finite continued fraction with numbers $p_j$, $q_j$, and $1 \le k \le m$.
   - (i) If $a_0 > 0$, then $p_{k-1} > 0$ and $p_k/p_{k-1} = [a_k; a_{k-1}, \dots, a_1, a_0]$.
   - (ii) $q_{k-1} > 0$ and $q_k/q_{k-1} = [a_k; a_{k-1}, \dots, a_1]$. If $k = 1$, the right side is $[a_1;] = a_1$.
   - (iii) If $a_0 = 0$ and $k \ge 2$, then $p_{k-1} > 0$ and $p_k/p_{k-1} = [a_k; a_{k-1}, \dots, a_2]$. If $k = 2$, the right side is $[a_2;] = a_2$.
   - (iv) If $a_0, \dots, a_m$ is a finite simple continued fraction and $a_0 \ge 1$, then $a_k, a_{k-1}, \dots, a_0$ is a finite simple continued fraction. If $a_0, \dots, a_m$ is a finite simple continued fraction, then so is $a_k, a_{k-1}, \dots, a_1$.
:::

## 직관

수렴분수의 분자 $p_k$는 $a_0, \dots, a_k$로 만든 식인데, 이 식은 항을 거꾸로 늘어놓아도 바뀌지 않습니다. 예를 들어 $p_1 = a_1 a_0 + 1$은 $a_0$과 $a_1$을 바꿔도 같고, $p_2 = a_2 a_1 a_0 + a_2 + a_0$도 $a_0$과 $a_2$를 바꿔도 같습니다. 그래서 $a_k, \dots, a_0$의 분자도 $p_k$입니다. 또 (1)에서 보듯 연분수의 분모는 맨 앞 항을 뺀 나머지의 분자이므로, $a_k, \dots, a_0$의 분모는 $a_{k-1}, \dots, a_0$의 분자이고, 같은 대칭성으로 그것은 $p_{k-1}$입니다. (2)가 이것을 넷 모두에 대해 적은 것입니다.

(1)은 이 대칭성을 증명하는 데 쓰는 "앞에 항을 붙이는 공식"입니다. 연분수의 정의는 앞 항을 바깥에 두고 $c + \dfrac{1}{[d_0; \dots]}$로 쌓으므로, 앞에 항 $c$를 붙이면 새 분자는 $c \times (\text{옛 분자}) + (\text{옛 분모})$, 새 분모는 옛 분자가 됩니다. 점화식은 뒤에 항을 붙이는 공식이고, (1)은 앞에 항을 붙이는 공식입니다. 뒤집으면 앞과 뒤가 바뀌므로 둘이 서로 옮겨 갑니다.

$a_0 > 0$이라는 조건은 뒤집은 열에서 $a_0$이 마지막 항이 되기 때문에 필요합니다. 마지막 항은 양수여야 연분수입니다.

## 증명

:::idea
(1)은 $p^{c}_{k+1}$과 $c\, p^{d}_k + q^{d}_k$가 같은 처음 값과 같은 점화식을 만족한다는 것으로 보인다. (2)는 $k$에 대한 귀납으로, 뒤집은 열 $a_{k+1}, a_k, \dots, a_0$이 "$a_{k+1}$을 앞에 붙인 $a_k, \dots, a_0$"이라는 것과 (1)로 보인다. (3)은 (2)와 [[continued-fraction-convergents|수렴분수와 점화식]]의 (3)에서 바로 나온다.
:::

:::hint
(2)의 귀납 단계에서 $p^{b}_{k+1} = a_{k+1} p_k + p_{k-1}$이 되는데, 이것은 점화식 그대로 $p_{k+1}$이다.
:::

:::proof
정수의 성질 (Z1)–(Z3)은 [[prime-number|소수]]의 진술에서, (Z5)–(Z8)과 (L1)–(L3)은 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들이거나 증명한 것이고, 정수의 합과 곱이 정수라는 것은 [[even-and-odd|짝수와 홀수]]의 진술에서 받아들인 것이다. 귀납은 [[mathematical-induction|수학적 귀납법]]의 시작점이 $m$인 꼴이다. 유한 연분수의 번호는 "연분수 (2)"처럼, 수렴분수와 점화식의 번호는 "점화식 (3)"처럼 짚고, 앞에 아무것도 없는 번호는 이 항목의 번호이다.

**(1)** $d_k > 0$($0 \le k \le n$)이므로 열 $c, d_0, \dots, d_n$은 $1$번째부터 $n + 1$번째 항이 모두 양수이고, 유한 연분수이다. 그 $k$번째 항을 $e_k$로 쓰면 $e_0 = c$이고 $1 \le k \le n + 1$에서 $e_k = d_{k-1}$이다.

$-1 \le k \le n$에서 $P_{k+1} = c\, p^{d}_k + q^{d}_k$, $Q_{k+1} = p^{d}_k$로 두고, 또 $P_{-1} = 1$, $Q_{-1} = 0$으로 둔다. 그러면 $P_{-1} = 1$, $Q_{-1} = 0$이고
$$
\begin{aligned}
P_0 &= c\, p^{d}_{-1} + q^{d}_{-1} = c \cdot 1 + 0 = e_0, \\
Q_0 &= p^{d}_{-1} = 1
\end{aligned}
$$
이다. $1 \le j \le n + 1$이면 $j - 1 \ge 0$이고, $d_0, \dots, d_n$의 점화식 $p^{d}_{j-1} = d_{j-1} p^{d}_{j-2} + p^{d}_{j-3}$은 $j - 1 \ge 1$일 때만 쓸 수 있으므로 $j = 1$과 $j \ge 2$로 나눈다. $j = 1$이면
$$
\begin{aligned}
P_1 &= c\, p^{d}_0 + q^{d}_0 = c\, d_0 + 1 \\
&= e_1 P_0 + P_{-1}, \\
Q_1 &= p^{d}_0 = d_0 = e_1 Q_0 + Q_{-1}
\end{aligned}
$$
이다((K1)–(K3)). $2 \le j \le n + 1$이면 점화식의 정의에 의해 $p^{d}_{j-1} = d_{j-1} p^{d}_{j-2} + p^{d}_{j-3}$, $q^{d}_{j-1} = d_{j-1} q^{d}_{j-2} + q^{d}_{j-3}$이므로 (K1)–(K3)에 의해
$$
\begin{aligned}
P_j &= c(d_{j-1} p^{d}_{j-2} + p^{d}_{j-3}) \\
&\qquad + (d_{j-1} q^{d}_{j-2} + q^{d}_{j-3}) \\
&= d_{j-1} P_{j-1} + P_{j-2} \\
&= e_j P_{j-1} + P_{j-2}
\end{aligned}
$$
이고, 마찬가지로 $Q_j = p^{d}_{j-1} = d_{j-1} p^{d}_{j-2} + p^{d}_{j-3} = e_j Q_{j-1} + Q_{j-2}$이다. 따라서 $P_k$, $Q_k$($-1 \le k \le n + 1$)는 유한 연분수 $e_0, \dots, e_{n+1}$의 $p$, $q$를 정하는 조건을 모두 만족하고, 점화식의 정의에서 그런 수가 한 벌뿐이므로 $P_k = p^{c}_k$, $Q_k = q^{c}_k$이다. 이것이 (1)이다.

**(2)** $k$에 대한 귀납으로 보인다. $b_0, \dots, b_k$는 $1 \le j \le k$에서 $b_j = a_{k-j}$가 $a_0, \dots, a_{k-1}$ 가운데 하나이고, $k \ge 1$일 때 그것들은 모두 양수이므로($a_0 > 0$이고 $1 \le i \le k$에서 $a_i > 0$) 유한 연분수이다.

$k = 0$이면 $b_0 = a_0$이므로 두 연분수는 같고 $p^{b}_0 = a_0 = p_0$, $q^{b}_0 = 1 = q_0$, $p^{b}_{-1} = 1 = p_{-1}$, $q^{b}_{-1} = 0 = q_{-1}$이다. 이것은 $p^{b}_0 = p_0$, $q^{b}_0 = 1 = p_{-1}$, $p^{b}_{-1} = 1 = q_0$, $q^{b}_{-1} = 0 = q_{-1}$으로 읽어도 맞으므로 $k = 0$에서 (2)가 성립한다.

$k \ge 0$에서 (2)가 모든 유한 연분수에 대해 성립한다고 하고, $a_0, \dots, a_{k+1}$이 유한 연분수이며 $a_0 > 0$이라 하자. $d_j = a_{k-j}$($0 \le j \le k$)로 두면 $d_0, \dots, d_k$는 $a_0, \dots, a_k$를 뒤집은 것이고, $d_0 = a_k$와 $d_k = a_0$을 포함해 모든 항이 양수이다($k \ge 1$이면 $a_k > 0$이고, $k = 0$이면 $d_0 = a_0 > 0$). 점화식 (1)에 의해 $a_0, \dots, a_k$의 $p$, $q$는 $a_0, \dots, a_{k+1}$의 $p_j$, $q_j$($-1 \le j \le k$)와 같고, $k = 0$이거나 $a_0 > 0$이므로 귀납 가정에 의해
$$
\begin{aligned}
p^{d}_k &= p_k, \quad & q^{d}_k &= p_{k-1}, \\
p^{d}_{k-1} &= q_k, \quad & q^{d}_{k-1} &= q_{k-1}
\end{aligned}
$$
이다. $a_0, \dots, a_{k+1}$을 뒤집은 열 $b_0, \dots, b_{k+1}$은 $b_0 = a_{k+1}$이고 $1 \le j \le k + 1$에서 $b_j = a_{k+1-j} = d_{j-1}$이므로, $c = a_{k+1}$을 $d_0, \dots, d_k$ 앞에 붙인 열이다. (1)을 $k$와 $k - 1$에 쓰면
$$
\begin{aligned}
p^{b}_{k+1} &= a_{k+1} p^{d}_k + q^{d}_k \\
&= a_{k+1} p_k + p_{k-1} = p_{k+1}, \\
q^{b}_{k+1} &= p^{d}_k = p_k, \\
p^{b}_k &= a_{k+1} p^{d}_{k-1} + q^{d}_{k-1} \\
&= a_{k+1} q_k + q_{k-1} = q_{k+1}, \\
q^{b}_k &= p^{d}_{k-1} = q_k
\end{aligned}
$$
이다(첫째와 셋째 줄의 마지막 등호는 점화식의 정의). 이것이 $k + 1$에서의 (2)이다.

**(3)** $1 \le k \le m$이라 하자. 점화식 (1)에 의해 유한 연분수 $a_0, \dots, a_k$의 $p$, $q$는 $p_j$, $q_j$($-1 \le j \le k$)와 같다.

(i) $a_0 > 0$이면 점화식 (2)에 의해 $p_{k-1} > 0$이다($k - 1 \ge 0$). (2)를 $a_0, \dots, a_k$에 쓰고 점화식 (3)을 뒤집은 열 $b_0, \dots, b_k$에 쓰면
$$
[a_k; a_{k-1}, \dots, a_0] = \frac{p^{b}_k}{q^{b}_k} = \frac{p_k}{p_{k-1}}
$$
이다.

(ii) 점화식 (2)에 의해 $q_{k-1} > 0$이다. $k = 1$이면 $q_1 = a_1 q_0 + q_{-1} = a_1$, $q_0 = 1$이므로 $q_1/q_0 = a_1 = [a_1;]$이다. $k \ge 2$라 하자. $d_j = a_{j+1}$($0 \le j \le k - 1$)로 두면 $d_0, \dots, d_{k-1}$은 모든 항이 양수인 유한 연분수이고, $a_0, \dots, a_k$는 $c = a_0$을 그 앞에 붙인 열이다. (1)에 의해 $q_k = q^{c}_k = p^{d}_{k-1}$, $q_{k-1} = q^{c}_{k-1} = p^{d}_{k-2}$이다. $d_0 = a_1 > 0$이고 $k - 1 \ge 1$이므로 (i)을 유한 연분수 $d_0, \dots, d_{k-1}$과 번호 $k - 1$에 쓰면
$$
\begin{aligned}
\frac{q_k}{q_{k-1}} &= \frac{p^{d}_{k-1}}{p^{d}_{k-2}} = [d_{k-1}; d_{k-2}, \dots, d_0] \\
&= [a_k; a_{k-1}, \dots, a_1]
\end{aligned}
$$
이다.

(iii) $a_0 = 0$이고 $k \ge 2$이면 (ii)와 같은 $d_0, \dots, d_{k-1}$에 (1)을 $c = 0$으로 쓰면 $p_k = 0 \cdot p^{d}_{k-1} + q^{d}_{k-1} = q^{d}_{k-1}$, $p_{k-1} = q^{d}_{k-2}$이다. (ii)를 유한 연분수 $d_0, \dots, d_{k-1}$과 번호 $k - 1$($1 \le k - 1$)에 쓰면 $q^{d}_{k-2} > 0$이고
$$
\begin{aligned}
\frac{p_k}{p_{k-1}} &= \frac{q^{d}_{k-1}}{q^{d}_{k-2}} = [d_{k-1}; d_{k-2}, \dots, d_1] \\
&= [a_k; a_{k-1}, \dots, a_2]
\end{aligned}
$$
이다.

(iv) $a_0, \dots, a_m$이 유한 단순 연분수이면 $1 \le i \le k$에서 $a_i$는 자연수이다. $a_0 \ge 1$이면 $a_0$도 자연수이므로 $a_k, \dots, a_0$은 첫 항 $a_k$가 정수이고 나머지 항이 자연수이다. $a_k, \dots, a_1$도 첫 항이 정수이고 나머지 항이 자연수이다. $\blacksquare$
:::

## 예시와 반례

:::example[$[3; 1, 4, 2]$와 그것을 뒤집은 $[2; 4, 1, 3]$]
$a_0, a_1, a_2, a_3 = 3, 1, 4, 2$이면
$$
\begin{aligned}
p_{-1}, p_0, \dots, p_3 &= 1, 3, 4, 19, 42, \\
q_{-1}, q_0, \dots, q_3 &= 0, 1, 1, 5, 11
\end{aligned}
$$
입니다. 뒤집은 $b_0, b_1, b_2, b_3 = 2, 4, 1, 3$에서는
$$
\begin{aligned}
p^{b}_{-1}, \dots, p^{b}_3 &= 1, 2, 9, 11, 42, \\
q^{b}_{-1}, \dots, q^{b}_3 &= 0, 1, 4, 5, 19
\end{aligned}
$$
이고, (2)대로 $p^{b}_3 = 42 = p_3$, $q^{b}_3 = 19 = p_2$, $p^{b}_2 = 11 = q_3$, $q^{b}_2 = 5 = q_2$입니다. (3)의 (i), (ii)는
$$
\begin{gathered}
\frac{p_3}{p_2} = \frac{42}{19} = [2; 4, 1, 3], \\
\frac{q_3}{q_2} = \frac{11}{5} = [2; 4, 1]
\end{gathered}
$$
입니다. 뒤에서부터 계산해도 $[1; 3] = \tfrac{4}{3}$, $[4; 1, 3] = \tfrac{19}{4}$, $[2; 4, 1, 3] = \tfrac{42}{19}$이고 $[4; 1] = 5$, $[2; 4, 1] = \tfrac{11}{5}$입니다.
:::

:::example[첫 항이 $0$인 $[0; 2, 5, 3]$]
$a_0 = 0$이면 (3)의 (i)을 쓸 수 없고 (iii)을 씁니다. $p_{-1}, p_0, \dots, p_3 = 1, 0, 1, 5, 16$이고 $q_{-1}, q_0, \dots, q_3 = 0, 1, 2, 11, 35$입니다. (iii)에 의해
$$
\frac{p_3}{p_2} = \frac{16}{5} = [3; 5]
$$
이고 실제로 $[3; 5] = 3 + \tfrac{1}{5}$입니다. (ii)는 $\dfrac{q_3}{q_2} = \dfrac{35}{11} = [3; 5, 2]$이고, $[5; 2] = \tfrac{11}{2}$, $[3; 5, 2] = 3 + \tfrac{2}{11} = \tfrac{35}{11}$입니다.
:::

:::counterexample[첫 항이 $0$인 $[0; 2, 3]$에서 $p_1/p_0$]
(3)의 (i)에는 $a_0 > 0$이 필요합니다. $a_0, a_1, a_2 = 0, 2, 3$이면 $p_0 = 0$이므로 $\dfrac{p_1}{p_0}$은 뜻이 없습니다. 항을 뒤집은 열 $3, 2, 0$도 마지막 항이 $0$이어서 유한 연분수가 아닙니다($[2; 0]$은 $2 + 0^{-1}$이 되어야 하는데 $0$의 역수가 없습니다).
:::

## 확인 질문

:::check[$[1; 3, 2]$의 $p_2/p_1$과 $q_2/q_1$을 연분수로 쓰면?]
$p_{-1}, p_0, p_1, p_2 = 1, 1, 4, 9$, $q_{-1}, q_0, q_1, q_2 = 0, 1, 3, 7$입니다. (3)의 (i), (ii)에 의해 $\dfrac{p_2}{p_1} = \dfrac{9}{4} = [2; 3, 1]$, $\dfrac{q_2}{q_1} = \dfrac{7}{3} = [2; 3]$입니다. 확인하면 $[3; 1] = 4$, $[2; 3, 1] = 2 + \tfrac{1}{4}$이고 $[2; 3] = 2 + \tfrac{1}{3}$입니다.
:::

:::check[실수 $c$를 $[2; 3]$ 앞에 붙인 $[c; 2, 3]$의 $p_2$, $q_2$는?]
$[2; 3]$의 $p^{d}_1 = 3 \cdot 2 + 1 = 7$, $q^{d}_1 = 3$이므로 (1)에 의해 $p^{c}_2 = 7c + 3$, $q^{c}_2 = 7$입니다. 따라서 $[c; 2, 3] = \dfrac{7c + 3}{7} = c + \dfrac{3}{7}$이고, 이것은 [[finite-continued-fraction|유한 연분수]]의 (2)에 의해 $c + \dfrac{1}{[2; 3]} = c + \dfrac{1}{7/3}$과 같습니다.
:::
