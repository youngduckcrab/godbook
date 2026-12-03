---
title: 정칙 연쇄의 예
title_en: Examples of Regular Chains
aliases: [오즈의 날씨의 극한 확률벡터, 두 상태 정칙 연쇄, examples of regular Markov chains]
kind: proposition
field: probability
msc: ["60J10", "15B51"]
level: undergrad
summary: 오즈의 날씨 행렬은 q = 2 인 정칙 연쇄이고 w = (2/5, 1/5, 2/5) 이며, 두 상태 전이행렬은 a, b 가 양수이고 a + b < 2 일 때 정확히 정칙 연쇄이고, 행이 모두 같은 전이행렬은 그 행의 성분이 모두 양수일 때 정확히 정칙 연쇄이며, 거듭제곱의 성분이 모두 양수가 되는 가장 작은 지수가 상태의 수보다 큰 예가 있다는 것을 계산으로 보인다.
requires: [real-number-arithmetic, order-properties-of-reals, matrix, matrix-product, power-of-linear-map, stochastic-matrix, limit-of-matrix-sequence, accessible-states, examples-of-transition-matrices, ergodic-and-regular-chains, limit-theorem-for-regular-chains, fixed-vector-of-a-regular-chain]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 11.1절 Introduction, Example 11.2 와 Table 11.1 (p.407–408), Example 11.4 (p.409), Example 11.5 (p.409–410); 11.3절 Ergodic Markov Chains, Example 11.16, Example 11.17 (p.433), 소절 Regular Markov Chains 첫 두 문단 (p.434), Example 11.18 (p.435), Example 11.19, Example 11.20 (p.436–437); 11.3절 연습문제 3 (p.442), 4, 6 (p.443), 14, 15, 18, 19 (p.444)
    checked: original
    note: "(1)의 '오즈의 날씨 행렬은 P² 의 성분이 모두 양수라 정칙 연쇄' 는 소절 Regular Markov Chains 첫 문단(p.434)의 'The transition matrix of the Land of Oz example of Section 11.1 has p_NN = 0 but the second power P² has no zeros, so this is a regular Markov chain' 이다. w = (2/5, 1/5, 2/5) 는 Example 11.19(p.436)가 네 개의 방정식을 풀어 'w = ( .4 .2 .4 )' 로 얻고 Example 11.20(p.436–437)이 w_1 = 1 로 두는 방법으로 다시 얻는 값이며, Example 11.18(p.435)은 P⁶ 의 모든 행이 소수 셋째 자리까지 (.4, .2, .4) 라고 적는다. 이 항목은 wP = w 를 직접 계산하고 고정 확률벡터의 유일성으로 w 를 정했다. 빠르기의 어림 (5/8)^k 는 이 항목이 극한 정리의 (6)으로 계산한 것이다. (2)는 11.3절 연습문제 3(p.442)이 일반 2 × 2 전이행렬이 흡수 연쇄, 에르고딕이지만 정칙이 아닌 연쇄, 정칙 연쇄가 되는 조건을 묻는 것의 뒤 둘에 답한 것이고, (2)의 (iii)은 연습문제 4(p.443)가 에르고딕인 경우의 고정 확률벡터를 구하게 하는 것에 정칙 연쇄인 경우에 답한 것이다. (3)은 11.3절 연습문제 14(p.444)가 독립 시행 과정을 마르코프 연쇄로 보고 'What is its fixed probability vector? Is the chain always regular?' 라고 묻는 것과 같은 대상이다. (4)의 a = b = 1 인 행렬은 Example 11.16(p.433)의 행렬이고 연습문제 6(p.443)이 그것이 에르고딕이지만 정칙이 아님을 보이게 하며, 에렌페스트 모형은 Example 11.17(p.433)이 에르고딕이지만 정칙이 아니라고 적는 예이다. 술 취한 사람의 걸음은 둘째 문단(p.434)의 'An example of a nonregular Markov chain is an absorbing chain' 에 해당한다. (5)의 행렬 A 는 11.3절 연습문제 19(p.444)의 (a) 가 정의하는 r = 3 인 전이행렬(P(1, 2) = 1, P(2, 3) = P(2, 1) = 1/2, P(3, 1) = 1)의 상태 번호를 바꾼 것이고(이 항목의 상태 1, 2, 3 이 출처의 상태 3, 1, 2), 그 (b) 의 'For r = 3, verify that the fifth power is the first power that has no zeros' 를 계산한 것이다. 연습문제 19 는 f(r) = r² − 2r + 2 가 알려져 있다고 적고, 연습문제 18(p.444)은 정칙인지를 판정하는 지수의 상한을 묻는다. 예시 '오즈의 날씨의 네제곱' 은 Example 11.18 이 P⁶ 을 보이는 것과 같은 발상이고, 그 P⁴ 는 11.1절 Example 11.2 의 Table 11.1(p.408)이 P¹ 부터 P⁶ 까지를 소수 셋째 자리로 적는 가운데 P⁴ 와 같은 행렬이다(P² 의 가장 작은 성분 3/16 도 그 표에 .188 로 있다). Example 11.2(p.407)는 이 연쇄를 정칙 연쇄의 예라 한다. (2)의 행렬은 11.1절 Example 11.4(p.409)의 두 상태 행렬과 같은 꼴이다. (3)은 11.3절 연습문제 14 가 'Illustrate this for Example 11.5' 라 하는 Example 11.5(p.409–410)의 행렬, 곧 모든 행이 (.5, .25, .25) 인 행렬과 같은 대상이다. (4)의 에렌페스트 모형이 에르고딕이지만 정칙이 아니라는 것은 11.3절 연습문제 15(p.444)도 보이게 한다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 예의 수치(오즈의 w = (2/5, 1/5, 2/5) 와 d = 3/16, 세 상태 행렬의 A^q > O ⇔ q ≥ 5 와 w = (1/5, 2/5, 2/5))를 다시 계산해 표본 확인했다."
added: 2026-12-03
---

:::statement
전이행렬, 확률벡터, $c_r$과 성분별 순서 $>$는 [[stochastic-matrix|확률벡터와 전이행렬]]의 것이고, 에르고딕 연쇄와 정칙 연쇄는 [[ergodic-and-regular-chains|에르고딕 연쇄와 정칙 연쇄]]의 것이다. 정칙 연쇄의 극한 행렬 $W$와 그 행 $w$는 [[limit-theorem-for-regular-chains|정칙 연쇄의 극한 정리]]의 (4)의 것이고, 고정 확률벡터는 [[fixed-vector-of-a-regular-chain|정칙 연쇄의 고정 벡터]]의 것이다. 오즈의 날씨 행렬, 두 상태 전이행렬, 행이 모두 같은 전이행렬, 에렌페스트 모형의 $E$, 술 취한 사람의 걸음의 $D$는 [[examples-of-transition-matrices|전이행렬의 예]]의 (1)–(5)의 것이다.

1. (오즈의 날씨) 오즈의 날씨 행렬 $P$는 $q = 2$로 정칙 연쇄이고, $P^2$의 가장 작은 성분은 $\tfrac{3}{16}$이다. $P$의 하나뿐인 고정 확률벡터는
   $$
   w = \left( \tfrac{2}{5}, \tfrac{1}{5}, \tfrac{2}{5} \right)
   $$
   이다. $0$ 이상인 정수 $k$와 $n \ge 2k$인 정수 $n$에서 모든 $i$, $j$에 대하여 $|(P^n)_{i,j} - w_j| \le \left(\tfrac{5}{8}\right)^k$이다.
2. (두 상태) $a$, $b$가 $0 \le a \le 1$, $0 \le b \le 1$인 실수이고 $P = \begin{pmatrix} 1 - a & a \\ b & 1 - b \end{pmatrix}$라 하자.
   - (i) $P$가 에르고딕 연쇄인 것은 정확히 $a > 0$이고 $b > 0$일 때이다.
   - (ii) $P$가 정칙 연쇄인 것은 정확히 $a > 0$, $b > 0$이고 $a + b < 2$일 때이다. 이때 $P^2 > O$이다.
   - (iii) $P$가 정칙 연쇄이면 $w = \left(\tfrac{b}{a + b}, \tfrac{a}{a + b}\right)$이다.
3. (행이 모두 같은 전이행렬) $r$이 자연수이고 $v$가 $1 \times r$ 확률벡터이며 $P = c_r v$라 하자. $P$가 정칙 연쇄인 것과 $P$가 에르고딕 연쇄인 것과 $v > O$인 것은 서로 동치이다. 또 $v$가 어떤 확률벡터이든 $(P^n)_{n \ge 0}$은 $P$로 수렴하고, $P$가 정칙 연쇄이면 $W = P$이고 $w = v$이다.
4. (에르고딕 연쇄이지만 정칙 연쇄가 아닌 것) (2)에서 $a = b = 1$인 행렬과 에렌페스트 모형의 $E$는 에르고딕 연쇄이지만 정칙 연쇄가 아니다. 술 취한 사람의 걸음의 $D$는 에르고딕 연쇄도 정칙 연쇄도 아니다.
5. (가장 작은 지수가 상태의 수보다 큰 예)
   $$
   A = \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ \tfrac{1}{2} & \tfrac{1}{2} & 0 \end{pmatrix}
   $$
   은 전이행렬이고, $A^q > O$인 자연수 $q$는 정확히 $q \ge 5$인 것이다. 따라서 $A$는 정칙 연쇄이다. $A$의 하나뿐인 고정 확률벡터는 $\left(\tfrac{1}{5}, \tfrac{2}{5}, \tfrac{2}{5}\right)$이다.
:::

:::english
Transition matrices, probability vectors, $c_r$ and the entrywise order $>$ are as in the entry on probability vectors and transition matrices, and ergodic and regular chains are as in the entry on ergodic and regular chains. The limiting matrix $W$ of a regular chain and its row $w$ are as in (4) of the entry on the limit theorem for regular chains, and fixed probability vectors are as in the entry on fixed vectors of a regular chain. The Land of Oz matrix, the two-state transition matrix, the transition matrix with all rows equal, the matrix $E$ of the Ehrenfest model and the matrix $D$ of the drunkard's walk are as in (1)–(5) of the entry on examples of transition matrices.

1. (Land of Oz) The Land of Oz matrix $P$ is a regular chain with $q = 2$, and the smallest entry of $P^2$ is $\tfrac{3}{16}$. The only fixed probability vector of $P$ is
   $$
   w = \left( \tfrac{2}{5}, \tfrac{1}{5}, \tfrac{2}{5} \right).
   $$
   For an integer $k \ge 0$ and an integer $n \ge 2k$, $|(P^n)_{i,j} - w_j| \le \left(\tfrac{5}{8}\right)^k$ for all $i$, $j$.
2. (Two states) Let $a$, $b$ be real numbers with $0 \le a \le 1$, $0 \le b \le 1$, and $P = \begin{pmatrix} 1 - a & a \\ b & 1 - b \end{pmatrix}$.
   - (i) $P$ is an ergodic chain exactly when $a > 0$ and $b > 0$.
   - (ii) $P$ is a regular chain exactly when $a > 0$, $b > 0$ and $a + b < 2$. In that case $P^2 > O$.
   - (iii) If $P$ is a regular chain, then $w = \left(\tfrac{b}{a + b}, \tfrac{a}{a + b}\right)$.
3. (Transition matrices with all rows equal) Let $r$ be a natural number, $v$ a $1 \times r$ probability vector and $P = c_r v$. The statements "$P$ is a regular chain", "$P$ is an ergodic chain" and "$v > O$" are equivalent. Moreover, for any probability vector $v$, $(P^n)_{n \ge 0}$ converges to $P$, and if $P$ is a regular chain, then $W = P$ and $w = v$.
4. (Ergodic but not regular) The matrix of (2) with $a = b = 1$ and the matrix $E$ of the Ehrenfest model are ergodic chains but not regular chains. The matrix $D$ of the drunkard's walk is neither an ergodic chain nor a regular chain.
5. (An example whose smallest exponent exceeds the number of states)
   $$
   A = \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ \tfrac{1}{2} & \tfrac{1}{2} & 0 \end{pmatrix}
   $$
   is a transition matrix, and the natural numbers $q$ with $A^q > O$ are exactly those with $q \ge 5$. Hence $A$ is a regular chain. The only fixed probability vector of $A$ is $\left(\tfrac{1}{5}, \tfrac{2}{5}, \tfrac{2}{5}\right)$.
:::

## 직관

정칙 연쇄인지는 성분이 $0$인 자리가 어디인지로만 정해집니다. 두 상태에서는 머물지 못하고 늘 상대편으로 넘어가는 경우($a = b = 1$)와 한 상태에 갇히는 경우($a = 0$이나 $b = 0$)만 빠집니다((2)). 행이 모두 같은 전이행렬은 출발점과 상관없이 매 단계 같은 분포로 다음 상태를 정하는 연쇄, 곧 독립 시행이므로, 어떤 상태의 확률이 $0$이면 다른 상태에서 그 상태로는 결코 갈 수 없습니다((3)).

(5)의 $A$에서는 상태 $1 \to 2 \to 3 \to 1$로 도는 길이 $3$인 고리와 $2 \to 3 \to 2$로 도는 길이 $2$인 고리가 있습니다. 두 고리를 섞으면 상태 $2$에서 $2$로 돌아오는 길의 단계 수로 $2$ 이상의 모든 수가 나옵니다. 그러나 모든 출발점에서 모든 도착점으로 같은 단계 수의 길이 한꺼번에 있어야 성분이 모두 양수가 되고, 계산해 보면 그것은 $n = 5$에서 처음 일어납니다((5)). 그래서 이 예에서 $q$는 상태의 수 $3$보다 커야 합니다.

## 증명

:::idea
(1)과 (5)는 거듭제곱을 계산하고 $wP = w$를 직접 확인한 뒤 고정 확률벡터의 유일성을 쓴다. (2)와 (3)은 $P^2$나 $P^n$의 닫힌 꼴에서 양수인 성분을 읽고, 정칙 연쇄가 아닌 쪽은 대각성분이 $1$인 상태나 $0$인 열로 보인다. $w$는 이미 아는 극한과 극한의 유일성으로 정한다.
:::

:::proof
실수의 순서는 [[order-properties-of-reals|실수의 순서의 성질]]의 번호로 인용하고, 행렬의 곱은 [[matrix-product|행렬의 곱]]의 (2)의 성분 공식으로 계산한다. 아래에서 "전이행렬의 예의 (k)"는 [[examples-of-transition-matrices|전이행렬의 예]]의 진술 번호이다.

**(1)의 증명.** 전이행렬의 예의 (1)에 의해 $P^2 > O$이므로 $q = 2$로 $P$는 정칙 연쇄이다. $P^2$의 성분은 $\tfrac{7}{16}$, $\tfrac{3}{16}$, $\tfrac{3}{8} = \tfrac{6}{16}$, $\tfrac{1}{4} = \tfrac{4}{16}$뿐이므로 가장 작은 성분은 $\tfrac{3}{16}$이다. 곱의 공식으로
$$
\begin{aligned}
(wP)_1 &= \tfrac{2}{5} \cdot \tfrac{1}{2} + \tfrac{1}{5} \cdot \tfrac{1}{2} + \tfrac{2}{5} \cdot \tfrac{1}{4} = \tfrac{2}{5}, \\
(wP)_2 &= \tfrac{2}{5} \cdot \tfrac{1}{4} + \tfrac{1}{5} \cdot 0 + \tfrac{2}{5} \cdot \tfrac{1}{4} = \tfrac{1}{5}, \\
(wP)_3 &= \tfrac{2}{5} \cdot \tfrac{1}{4} + \tfrac{1}{5} \cdot \tfrac{1}{2} + \tfrac{2}{5} \cdot \tfrac{1}{2} = \tfrac{2}{5}
\end{aligned}
$$
이므로 $wP = w$이고, $w$는 성분이 $0$ 이상이고 합이 $1$인 확률벡터이다. [[fixed-vector-of-a-regular-chain|정칙 연쇄의 고정 벡터]]의 (3)에 의해 고정 확률벡터는 극한 행렬의 행 하나뿐이므로 그것이 이 $w$이다. 끝으로 [[limit-theorem-for-regular-chains|정칙 연쇄의 극한 정리]]의 (6)을 $r = 3$, $q = 2$, $d = \tfrac{3}{16}$에 쓰면 $1 - 2d = \tfrac{5}{8}$이므로 마지막 어림을 얻는다.

**(2)의 증명.** (i) $a > 0$이고 $b > 0$이라 하자. $p_{1,2} = a > 0$, $p_{2,1} = b > 0$이므로 [[accessible-states|갈 수 있는 상태]]의 정의($n = 1$)에 의해 $1$에서 $2$로, $2$에서 $1$로 갈 수 있고, 그 (1)에 의해 각 상태에서 자기 자신으로 갈 수 있다. 따라서 $P$는 에르고딕 연쇄이다. 거꾸로 $a = 0$이면 $p_{1,1} = 1$이고 $b = 0$이면 $p_{2,2} = 1$이므로, 어느 경우든 [[ergodic-and-regular-chains|에르고딕 연쇄와 정칙 연쇄]]의 (4)에 의해 $P$는 에르고딕 연쇄가 아니다.

(ii) $a > 0$, $b > 0$, $a + b < 2$라 하자. 곱의 공식으로
$$
\begin{aligned}
(P^2)_{1,1} &= (1 - a)^2 + ab, \\
(P^2)_{1,2} &= a(2 - a - b), \\
(P^2)_{2,1} &= b(2 - a - b), \\
(P^2)_{2,2} &= ab + (1 - b)^2
\end{aligned}
$$
이다. $ab > 0$이고 $2 - a - b > 0$이며 제곱은 $0$ 이상이므로(순서의 성질 (4)의 (iv)) 네 성분이 모두 양수이고, $P^2 > O$이다. 따라서 $P$는 정칙 연쇄이다. 거꾸로 $P$가 정칙 연쇄이면 에르고딕 연쇄와 정칙 연쇄의 (1)에 의해 에르고딕 연쇄이므로 (i)에 의해 $a > 0$, $b > 0$이다. $a \le 1$, $b \le 1$이므로 $a + b \le 2$이다. $a + b = 2$이면 $a = 2 - b \ge 1$이므로 $a = 1$이고 같은 방법으로 $b = 1$이다. 그러면 전이행렬의 예의 (2)의 (iii)에 의해 모든 $n$에서 $P^n$은 $I_2$이거나 $P$인데, $I_2$의 $(1, 2)$ 성분과 $P$의 $(1, 1)$ 성분이 $0$이므로 $P^n > O$인 $n$이 없어 $P$가 정칙 연쇄라는 것에 어긋난다. 따라서 $a + b < 2$이다.

(iii) (ii)에 의해 $0 < a + b < 2$이므로 전이행렬의 예의 (2)의 (ii)에 의해 $(P^n)_{n \ge 0}$은 두 행이 $\left(\tfrac{b}{a + b}, \tfrac{a}{a + b}\right)$인 행렬로 수렴한다. 정칙 연쇄의 극한 정리의 (4)에 의해 같은 행렬열은 $c_2 w$로도 수렴하므로, [[limit-of-matrix-sequence|행렬열의 극한]]의 (1)에 의해 두 극한은 같고 첫째 행을 비교하면 $w = \left(\tfrac{b}{a + b}, \tfrac{a}{a + b}\right)$이다.

**(3)의 증명.** 전이행렬의 예의 (3)에 의해 $P$는 전이행렬이고 $p_{i,j} = v_j$이며, 모든 자연수 $n$에서 $P^n = P$이다. $v > O$이면 $P > O$이므로 $q = 1$로 $P$는 정칙 연쇄이다. $P$가 정칙 연쇄이면 에르고딕 연쇄와 정칙 연쇄의 (1)에 의해 에르고딕 연쇄이다. $P$가 에르고딕 연쇄라 하고 어떤 $j$에서 $v_j = 0$이라 하자. $r = 1$이면 $v$는 확률벡터이므로 $v_1 = 1$이어서 $v_j = 0$일 수 없다. 따라서 $r \ge 2$이고 $i \ne j$인 상태 $i$가 있다. 모든 자연수 $n$에서 $(P^n)_{i,j} = v_j = 0$이고 $(P^0)_{i,j} = (I_r)_{i,j} = 0$이므로 $i$에서 $j$로 갈 수 없어, $P$가 에르고딕 연쇄라는 것에 어긋난다. 확률벡터의 성분은 $0$ 이상이므로 모든 $j$에서 $v_j > 0$, 곧 $v > O$이다(순서의 성질 (1)의 (ii)). 세 조건이 차례로 다음 것을 낳으므로 서로 동치이다.

$(P^n)_{n \ge 0}$의 자연수 부분은 모든 항이 $P$이므로 행렬열의 극한의 (2)의 (v)에 의해 $P$로 수렴한다. $P$가 정칙 연쇄이면 정칙 연쇄의 극한 정리의 (4)와 행렬열의 극한의 (1)에 의해 $W = P$이고, $c_r w = c_r v$의 첫째 행을 비교하면 $w = v$이다.

**(4)의 증명.** $a = b = 1$인 행렬은 (2)의 (i)에 의해 에르고딕 연쇄이고 (2)의 (ii)에 의해 정칙 연쇄가 아니다. $E$는 전이행렬의 예의 (4)의 (ii)에 의해 에르고딕 연쇄이고, 그 (4)의 (iii)에 의해 $E^n > O$인 $n$이 없으므로 정칙 연쇄가 아니다. $D$는 $5 \times 5$이고 $d_{1,1} = 1$이므로 에르고딕 연쇄와 정칙 연쇄의 (4)에 의해 에르고딕 연쇄도 정칙 연쇄도 아니다.

**(5)의 증명.** $A$의 성분은 $0$ 이상이고 각 행의 합이 $1$이므로 전이행렬이다. 곱의 공식으로 $A^2 = AA$, $A^3 = A^2 A$, $A^4 = A^3 A$, $A^5 = A^4 A$를 차례로 계산하면
$$
\begin{aligned}
A^4 &= \begin{pmatrix} 0 & \tfrac{1}{2} & \tfrac{1}{2} \\ \tfrac{1}{4} & \tfrac{1}{4} & \tfrac{1}{2} \\ \tfrac{1}{4} & \tfrac{1}{2} & \tfrac{1}{4} \end{pmatrix}, \\
A^5 &= \begin{pmatrix} \tfrac{1}{4} & \tfrac{1}{4} & \tfrac{1}{2} \\ \tfrac{1}{4} & \tfrac{1}{2} & \tfrac{1}{4} \\ \tfrac{1}{8} & \tfrac{3}{8} & \tfrac{1}{2} \end{pmatrix}
\end{aligned}
$$
이다(가운데 단계는 $A^2 = \begin{pmatrix} 0 & 0 & 1 \\ \tfrac{1}{2} & \tfrac{1}{2} & 0 \\ 0 & \tfrac{1}{2} & \tfrac{1}{2} \end{pmatrix}$, $A^3 = \begin{pmatrix} \tfrac{1}{2} & \tfrac{1}{2} & 0 \\ 0 & \tfrac{1}{2} & \tfrac{1}{2} \\ \tfrac{1}{4} & \tfrac{1}{4} & \tfrac{1}{2} \end{pmatrix}$). $A^5 > O$이므로 에르고딕 연쇄와 정칙 연쇄의 (2)에 의해 $q \ge 5$인 모든 자연수 $q$에서 $A^q > O$이다. $q \le 4$인 자연수 $q$에서 $A^q > O$였다면 같은 (2)에 의해 $A^4 > O$이어야 하는데 $(A^4)_{1,1} = 0$이므로 그렇지 않다. 고정 확률벡터는 $u = \left(\tfrac{1}{5}, \tfrac{2}{5}, \tfrac{2}{5}\right)$로 두고 곱의 공식으로 $(uA)_1 = \tfrac{2}{5} \cdot \tfrac{1}{2} = \tfrac{1}{5}$, $(uA)_2 = \tfrac{1}{5} \cdot 1 + \tfrac{2}{5} \cdot \tfrac{1}{2} = \tfrac{2}{5}$, $(uA)_3 = \tfrac{2}{5} \cdot 1 = \tfrac{2}{5}$를 확인하면 $uA = u$이고 $u$는 확률벡터이므로, 정칙 연쇄의 고정 벡터의 (3)에 의해 그것이 하나뿐인 고정 확률벡터이다.
:::

## 예시

:::example[오즈의 날씨의 네제곱]
곱의 공식으로
$$
P^4 = \begin{pmatrix} \tfrac{103}{256} & \tfrac{51}{256} & \tfrac{51}{128} \\ \tfrac{51}{128} & \tfrac{13}{64} & \tfrac{51}{128} \\ \tfrac{51}{128} & \tfrac{51}{256} & \tfrac{103}{256} \end{pmatrix}
$$
입니다. $w = \left(\tfrac{2}{5}, \tfrac{1}{5}, \tfrac{2}{5}\right)$와 성분마다 비교하면 차는 $\tfrac{3}{1280}$, $\tfrac{1}{1280}$, $\tfrac{1}{640}$, $\tfrac{1}{320}$ 가운데 하나이고, 가장 큰 것은 $\left|\tfrac{13}{64} - \tfrac{1}{5}\right| = \tfrac{1}{320}$입니다. (1)의 어림은 $n = 4 = 2 \cdot 2$에서 $\left(\tfrac{5}{8}\right)^2 = \tfrac{25}{64}$이므로 맞지만, 실제 차는 그보다 훨씬 작습니다. 차는 $n = 2$에서 $\tfrac{1}{20}$, $n = 4$에서 $\tfrac{1}{320}$, $n = 6$에서 $\tfrac{1}{5120}$로 두 단계마다 $\tfrac{1}{16}$배가 됩니다.
:::

## 확인 질문

:::check[(5)의 A 에 극한 정리의 (6)을 쓰면 어림은 몇 단계마다 얼마씩 줄어드는가?]
$A^5$의 가장 작은 성분은 $\tfrac{1}{8}$이므로 $q = 5$, $d = \tfrac{1}{8}$로 잡으면 $1 - 2d = \tfrac{3}{4}$입니다. 따라서 $n \ge 5k$이면 $|(A^n)_{i,j} - w_j| \le \left(\tfrac{3}{4}\right)^k$로, 다섯 단계마다 $\tfrac{3}{4}$배씩 줄어드는 어림입니다.
:::

:::check[(3)에서 v 에 0 인 성분이 있으면 Pⁿ 은 수렴하는가?]
수렴합니다. (3)에 의해 $v$가 어떤 확률벡터이든 $(P^n)_{n \ge 0}$은 $P$로 수렴하고, 극한의 행은 모두 $v$로 같습니다. 그러나 이때 $P$는 정칙 연쇄가 아니고, 극한의 행 $v$에는 $0$인 성분이 있어 정칙 연쇄의 극한 정리의 (5)와 같은 결론은 성립하지 않습니다.
:::

:::check[두 상태에서 a = 1, b = 1/3 이면 w 는 무엇인가?]
$a = 1 > 0$, $b = \tfrac{1}{3} > 0$이고 $a + b = \tfrac{4}{3} < 2$이므로 (2)의 (ii)에 의해 정칙 연쇄이고, (2)의 (iii)에 의해 $w = \left(\tfrac{1/3}{4/3}, \tfrac{1}{4/3}\right) = \left(\tfrac{1}{4}, \tfrac{3}{4}\right)$입니다. $p_{1,1} = 0$이어서 $P$ 자신에는 $0$인 성분이 있지만 정칙 연쇄인 데에는 지장이 없습니다.
:::
