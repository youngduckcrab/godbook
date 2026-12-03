---
title: 전이행렬의 예
title_en: Examples of Transition Matrices
aliases: [오즈의 날씨, 두 상태 전이행렬, 행이 모두 같은 전이행렬, 에렌페스트 모형, 술 취한 사람의 걸음, Land of Oz, two-state chain, Ehrenfest model, drunkard's walk]
kind: proposition
field: probability
msc: ["60J10", "15B51"]
level: undergrad
summary: 오즈의 날씨 전이행렬과 그 제곱, 두 상태 전이행렬의 거듭제곱의 닫힌 꼴과 극한, 행이 모두 같은 전이행렬의 거듭제곱, 공 네 개의 에렌페스트 모형에서 모든 상태끼리 갈 수 있지만 거듭제곱의 성분이 짝홀에 따라 0 이 된다는 것, 술 취한 사람의 걸음에서 양 끝 상태를 떠날 수 없다는 것을 계산한다.
requires: [even-and-odd, mathematical-induction, basic-limits, real-number-arithmetic, order-properties-of-reals, finite-sum-of-vectors, matrix, matrix-product, matrix-product-properties, power-of-linear-map, geometric-sequence-limit, limit-of-sum-and-product, stochastic-matrix, limit-of-matrix-sequence, matrix-power-as-path-sum, accessible-states]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 11.1절 Introduction, Example 11.1 (p.406), Example 11.2 와 Table 11.1 (p.407–408), 소절 Examples 의 Example 11.4 (p.409), Example 11.5 (p.409–410), Example 11.8 (p.410), 연습문제 2, 3, 7 (p.414); 11.2절 Absorbing Markov Chains, Example 11.13 (p.416); 11.3절 Ergodic Markov Chains, Example 11.17 (p.433), 소절 Regular Markov Chains 첫 문단 (p.434), 연습문제 3, 5, 6 (p.442–443), 14, 15 (p.444)
    checked: original
    note: "(1)의 P 는 출처 Example 11.1(p.406)의 오즈의 날씨 행렬(상태 R, N, S 를 1, 2, 3 으로)이고, 출처는 Example 11.2 와 Table 11.1(p.407–408)에서 P² 를 소수 셋째 자리까지 보인다. (1)의 P² 는 그 값을 분수로 적은 것과 같고, 11.3절 소절 Regular Markov Chains 첫 문단(p.434)은 이 P 가 p_NN = 0 이지만 P² 에는 0 이 없다고 적는다. (1)의 'P² > O' 는 이 말과 같다. (2)의 행렬은 Example 11.4(p.409)의 두 상태 행렬이고, 출처는 연습문제 2(p.414)에서 a = 0, b = 1/2 일 때 P, P², P³ 와 Pⁿ, 그리고 n 이 커질 때 Pⁿ 이 어떻게 되는지를 묻는다. (2)의 (i)의 닫힌 꼴 Pⁿ = W + sⁿ(I₂ − W) 는 그 물음을 모든 a, b 에 대해 답한 것이다. (3)은 Example 11.5(p.409–410)의 행이 모두 같은 행렬을 일반의 확률벡터 w 로 쓴 것이고, (3)의 (ii)는 연습문제 3(p.414)의 'What is Pⁿ?' 에 답한 것이다. (4)는 Example 11.8(p.410)의 공 네 개의 에렌페스트 모형(상태 0, …, 4 를 1, …, 5 로)이다. 11.3절 Example 11.17(p.433)은 이 모형에서 'if we start in state 0 we will, after any even number of steps, be in either state 0, 2 or 4, and after any odd number of steps, be in states 1 or 3' 이라 하고 그래서 에르고딕이지만 정칙이 아니라고 적는다. (4)의 (iii)은 이 짝홀 논법을 모든 출발 상태에 대해 경로의 합으로 증명한 것이다. (5)는 Example 11.13(p.416)의 술 취한 사람의 걸음(모퉁이 0, …, 4 를 상태 1, …, 5 로)이다. 출처는 0 과 4 가 흡수 상태이고 1, 2, 3 에서 흡수 상태 0 과 4 에 갈 수 있다('from any of these it is possible to reach the absorbing states 0 and 4')고 적는다. (5)의 (ii), (iii)은 그 말을 갈 수 있는 상태의 정의로 증명한 것이다. 11.3절 연습문제 3(p.442)은 (2)의 일반의 2 × 2 행렬이 흡수, 에르고딕이지만 정칙이 아닌 것, 정칙인 것이 되는 조건을 묻는다. 예시 '두 상태에서 a = 1/4, b = 1/2' 의 P 는 11.3절 연습문제 5(a)(p.443)의 행렬과 같고, 출처는 그 고정 확률벡터를 구하라고 한다(그것은 W 의 행 (2/3, 1/3)이다). 반례 '두 상태에서 a + b 가 0 이거나 2 인 경우' 의 두 행렬은 11.1절 연습문제 7(p.414)의 두 행렬이고, a = b = 1 인 경우는 11.3절 연습문제 6(p.443)이 'Show that P^n does not tend to a limit' 이라고 하는 것과 같은 결론이다. (3)에 관해 11.3절 연습문제 14(p.444)는 독립 시행을 마르코프 연쇄로 보고 고정 확률벡터와 정칙 여부를 물으며 Example 11.5 로 보이라고 한다. (4)의 (ii), (iii)은 11.3절 연습문제 15(p.444)의 'Show that Example 11.8 is an ergodic chain, but not a regular chain' 과 같은 결론이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 두 상태 연쇄의 Pⁿ 닫힌 꼴과 수렴 조건 0 < a + b < 2 를 다시 유도해 표본 확인했다."
added: 2026-12-03
---

:::statement
전이행렬, 확률벡터, 모든 성분이 $1$인 $r \times 1$ 행렬 $c_r$, 성분별 순서 $>$는 [[stochastic-matrix|확률벡터와 전이행렬]]의 것이고, 거듭제곱 $P^n$은 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 행렬의 거듭제곱이다. 행렬열의 수렴은 [[limit-of-matrix-sequence|행렬열의 극한]]의 것이고, "갈 수 있다"와 "집합에 갈 수 있다"는 [[accessible-states|갈 수 있는 상태]]의 것이다. 아래에서 $n$은 $0$ 이상인 정수이다.

1. (오즈의 날씨)
   $$
   P = \begin{pmatrix} \tfrac{1}{2} & \tfrac{1}{4} & \tfrac{1}{4} \\ \tfrac{1}{2} & 0 & \tfrac{1}{2} \\ \tfrac{1}{4} & \tfrac{1}{4} & \tfrac{1}{2} \end{pmatrix}
   $$
   은 전이행렬이고
   $$
   P^2 = \begin{pmatrix} \tfrac{7}{16} & \tfrac{3}{16} & \tfrac{3}{8} \\ \tfrac{3}{8} & \tfrac{1}{4} & \tfrac{3}{8} \\ \tfrac{3}{8} & \tfrac{3}{16} & \tfrac{7}{16} \end{pmatrix}
   $$
   이다. 따라서 $P^2 > O$이고, 모든 상태에서 모든 상태로 갈 수 있다.
2. (두 상태) $a$, $b$가 $0 \le a \le 1$, $0 \le b \le 1$인 실수이면 $P = \begin{pmatrix} 1 - a & a \\ b & 1 - b \end{pmatrix}$는 전이행렬이다.
   - (i) $a + b > 0$이면 $s = 1 - a - b$와
     $$
     W = \begin{pmatrix} \tfrac{b}{a + b} & \tfrac{a}{a + b} \\ \tfrac{b}{a + b} & \tfrac{a}{a + b} \end{pmatrix}
     $$
     에 대하여 $W$는 전이행렬이고, $0$ 이상인 모든 정수 $n$에서 $P^n = W + s^n (I_2 - W)$이다.
   - (ii) $0 < a + b < 2$이면 $(P^n)_{n \ge 0}$은 $W$로 수렴한다.
   - (iii) $a = b = 0$이면 모든 $n$에서 $P^n = I_2$이다. $a = b = 1$이면 $n$이 짝수일 때 $P^n = I_2$, 홀수일 때 $P^n = P$이다.
3. (행이 모두 같은 전이행렬) $r$이 자연수이고 $w$가 $1 \times r$ 확률벡터이면 $P = c_r w$는 모든 행이 $w$인 $r \times r$ 행렬, 곧 $p_{i,j} = w_j$인 행렬이다.
   - (i) $P$는 전이행렬이다.
   - (ii) 모든 자연수 $n$에서 $P^n = P$이다.
   - (iii) 모든 $1 \times r$ 확률벡터 $u$에서 $uP = w$이다.
4. (에렌페스트 모형, 공 네 개) $5 \times 5$ 행렬 $E$를 $k \in \{1, 2, 3, 4\}$에서 $e_{k,k+1} = \tfrac{5 - k}{4}$, $k \in \{2, 3, 4, 5\}$에서 $e_{k,k-1} = \tfrac{k - 1}{4}$, 나머지 성분은 $0$으로 정한다(상태 $k$는 첫째 항아리에 공이 $k - 1$개 있는 것으로 읽는다).
   - (i) $E$는 전이행렬이다.
   - (ii) 모든 상태에서 모든 상태로 갈 수 있다.
   - (iii) $n + i + j$가 홀수이면 $(E^n)_{i,j} = 0$이다. 따라서 $0$ 이상인 어떤 정수 $n$에서도 $E^n > O$가 아니다.
5. (술 취한 사람의 걸음) $5 \times 5$ 행렬 $D$를 $d_{1,1} = d_{5,5} = 1$, $k \in \{2, 3, 4\}$에서 $d_{k,k-1} = d_{k,k+1} = \tfrac{1}{2}$, 나머지 성분은 $0$으로 정한다.
   - (i) $D$는 전이행렬이다.
   - (ii) 모든 $n$에서 $(D^n)_{1,1} = (D^n)_{5,5} = 1$이고, $j \ne 1$이면 $(D^n)_{1,j} = 0$, $j \ne 5$이면 $(D^n)_{5,j} = 0$이다. 따라서 $1$에서 갈 수 있는 상태는 $1$뿐이고 $5$에서 갈 수 있는 상태는 $5$뿐이다.
   - (iii) 모든 상태에서 $\{1, 5\}$에 갈 수 있다. $2$에서 $1$로 갈 수 있지만 $1$에서 $2$로는 갈 수 없다.
:::

:::english
Transition matrices, probability vectors, the $r \times 1$ matrix $c_r$ with all entries $1$, and the entrywise order $>$ are as in the entry on probability vectors and transition matrices, and the power $P^n$ is the matrix power of the entry on powers of linear maps and matrices. Convergence of sequences of matrices is as in the entry on limits of sequences of matrices, and "it is possible to go" and "it is possible to go to a set" are as in the entry on accessible states. Below, $n$ is a nonnegative integer.

1. (Weather in the Land of Oz)
   $$
   P = \begin{pmatrix} \tfrac{1}{2} & \tfrac{1}{4} & \tfrac{1}{4} \\ \tfrac{1}{2} & 0 & \tfrac{1}{2} \\ \tfrac{1}{4} & \tfrac{1}{4} & \tfrac{1}{2} \end{pmatrix}
   $$
   is a transition matrix, and
   $$
   P^2 = \begin{pmatrix} \tfrac{7}{16} & \tfrac{3}{16} & \tfrac{3}{8} \\ \tfrac{3}{8} & \tfrac{1}{4} & \tfrac{3}{8} \\ \tfrac{3}{8} & \tfrac{3}{16} & \tfrac{7}{16} \end{pmatrix}.
   $$
   Hence $P^2 > O$, and it is possible to go from every state to every state.
2. (Two states) If $a$, $b$ are real numbers with $0 \le a \le 1$ and $0 \le b \le 1$, then $P = \begin{pmatrix} 1 - a & a \\ b & 1 - b \end{pmatrix}$ is a transition matrix.
   - (i) If $a + b > 0$, then for $s = 1 - a - b$ and
     $$
     W = \begin{pmatrix} \tfrac{b}{a + b} & \tfrac{a}{a + b} \\ \tfrac{b}{a + b} & \tfrac{a}{a + b} \end{pmatrix}
     $$
     the matrix $W$ is a transition matrix and $P^n = W + s^n (I_2 - W)$ for every integer $n \ge 0$.
   - (ii) If $0 < a + b < 2$, then $(P^n)_{n \ge 0}$ converges to $W$.
   - (iii) If $a = b = 0$, then $P^n = I_2$ for every $n$. If $a = b = 1$, then $P^n = I_2$ for even $n$ and $P^n = P$ for odd $n$.
3. (Transition matrices with all rows equal) If $r$ is a natural number and $w$ is a $1 \times r$ probability vector, then $P = c_r w$ is the $r \times r$ matrix all of whose rows are $w$, that is, $p_{i,j} = w_j$.
   - (i) $P$ is a transition matrix.
   - (ii) $P^n = P$ for every natural number $n$.
   - (iii) $uP = w$ for every $1 \times r$ probability vector $u$.
4. (The Ehrenfest model with four balls) Define the $5 \times 5$ matrix $E$ by $e_{k,k+1} = \tfrac{5 - k}{4}$ for $k \in \{1, 2, 3, 4\}$, $e_{k,k-1} = \tfrac{k - 1}{4}$ for $k \in \{2, 3, 4, 5\}$, and all other entries $0$ (state $k$ is read as $k - 1$ balls in the first urn).
   - (i) $E$ is a transition matrix.
   - (ii) It is possible to go from every state to every state.
   - (iii) If $n + i + j$ is odd, then $(E^n)_{i,j} = 0$. Hence $E^n > O$ for no integer $n \ge 0$.
5. (The drunkard's walk) Define the $5 \times 5$ matrix $D$ by $d_{1,1} = d_{5,5} = 1$, $d_{k,k-1} = d_{k,k+1} = \tfrac{1}{2}$ for $k \in \{2, 3, 4\}$, and all other entries $0$.
   - (i) $D$ is a transition matrix.
   - (ii) For every $n$, $(D^n)_{1,1} = (D^n)_{5,5} = 1$, $(D^n)_{1,j} = 0$ for $j \ne 1$, and $(D^n)_{5,j} = 0$ for $j \ne 5$. Hence the only state accessible from $1$ is $1$, and the only state accessible from $5$ is $5$.
   - (iii) From every state it is possible to go to $\{1, 5\}$. It is possible to go from $2$ to $1$, but not from $1$ to $2$.
:::

## 직관

다섯 예는 앞 항목들의 말이 실제 행렬에서 어떻게 보이는지를 보여 줍니다. 오즈의 날씨 (1)에서는 맑은 날 다음날이 맑을 몫 $p_{2,2}$가 $0$이지만 이틀 뒤에는 모든 성분이 양수가 됩니다. 두 상태 (2)에서는 $P^n$을 닫힌 꼴로 쓸 수 있고, $|s| < 1$이면 $s^n$이 $0$으로 가므로 $P^n$의 두 행이 같은 행 $W$의 행으로 다가갑니다. 출발한 상태를 잊는다는 것입니다. 행이 처음부터 모두 같으면 (3) 한 단계 만에 출발한 상태를 잊고, 그 뒤로는 거듭 곱해도 변하지 않습니다.

에렌페스트 모형 (4)에서는 한 단계마다 첫째 항아리의 공이 하나 늘거나 줄므로 상태의 짝홀이 매 단계 바뀝니다. 그래서 모든 상태끼리 갈 수는 있지만, 같은 단계의 수로 모든 상태에 갈 수는 없습니다. 술 취한 사람의 걸음 (5)에서는 양 끝 $1$과 $5$에 들어가면 나오지 못합니다. 가운데 상태에서는 양 끝으로 갈 수 있지만 양 끝에서는 가운데로 갈 수 없으므로, "갈 수 있다"가 대칭이 아님을 보여 줍니다.

## 증명

:::idea
행렬마다 행의 합을 계산해 전이행렬임을 보이고, 거듭제곱은 곱의 공식과 귀납법으로, "갈 수 있는가"는 [[matrix-power-as-path-sum|행렬의 거듭제곱과 경로의 합]]의 (4)의 (ii)로 성분이 양수인 경로를 찾거나 없음을 보여 판정한다. (2)의 닫힌 꼴은 $W^2 = W$와 $W(I_2 - W) = (I_2 - W)W = O$에서 나온다.
:::

:::proof
행렬의 같음은 [[matrix|행렬]]의 (2), 성분의 덧셈·스칼라배는 그 (1), 곱의 성분은 [[matrix-product|행렬의 곱]]의 (2)로 계산하고, 곱의 결합·분배·스칼라배·단위행렬의 성질은 [[matrix-product-properties|행렬의 곱의 성질]]의 (1)–(4)로 인용한다. 전이행렬은 [[stochastic-matrix|확률벡터와 전이행렬]]의 (1)의 (i)로, 곧 성분이 $0$ 이상이고 각 행의 합이 $1$인지로 판정한다. 실수의 순서는 [[order-properties-of-reals|실수의 순서의 성질]]의 번호로 인용한다.

**(1)의 증명.** 행의 합은 $\tfrac{1}{2} + \tfrac{1}{4} + \tfrac{1}{4} = \tfrac{1}{2} + 0 + \tfrac{1}{2} = \tfrac{1}{4} + \tfrac{1}{4} + \tfrac{1}{2} = 1$이고 성분은 $0$ 이상이다. $P^2 = PP$의 성분을 곱의 공식으로 계산하면 위와 같다. 예를 들어 $(P^2)_{1,1} = \tfrac{1}{4} + \tfrac{1}{8} + \tfrac{1}{16} = \tfrac{7}{16}$, $(P^2)_{2,2} = \tfrac{1}{8} + 0 + \tfrac{1}{8} = \tfrac{1}{4}$, $(P^2)_{1,3} = \tfrac{1}{8} + \tfrac{1}{8} + \tfrac{1}{8} = \tfrac{3}{8}$이다. 모든 성분이 양수이므로 $P^2 > O$이고, 갈 수 있다는 정의에 $n = 2$를 쓰면 모든 $i$, $j$에서 $i$에서 $j$로 갈 수 있다.

**(2)의 증명.** $a \le 1$이므로 순서의 성질 (3)의 (i)에 의해 $1 - a \ge 0$이고, 같은 방법으로 $1 - b \ge 0$이다. 행의 합은 $(1 - a) + a = 1$, $b + (1 - b) = 1$이므로 $P$는 전이행렬이다.

(i) $a + b > 0$이므로 $W$의 성분은 정해지고 $0$ 이상이며(순서의 성질 (6)의 (i)과 (4)의 (iv)), 각 행의 합은 $\tfrac{b + a}{a + b} = 1$이다. 따라서 $W$는 전이행렬이다. $W$의 두 행이 같은 확률벡터 $w = \begin{pmatrix} \tfrac{b}{a + b} & \tfrac{a}{a + b} \end{pmatrix}$이므로 $W = c_2 w$이고, 확률벡터와 전이행렬의 (1)의 (ii)에 의해 $wc_2 = I_1$이므로
$$
\begin{aligned}
W^2 &= c_2 (w c_2) w = c_2 I_1 w \\
&= c_2 w = W
\end{aligned}
$$
이다. $F = I_2 - W$로 두면 분배법칙에 의해 $WF = W - W^2 = O$, $FW = W - W^2 = O$, $F^2 = F - WF = F$이다.

다음으로 $P = W + sF$를 성분마다 확인한다. $(1, 1)$ 성분은
$$
\begin{aligned}
&\tfrac{b}{a + b} + (1 - a - b)\tfrac{a}{a + b} \\
&\quad = \tfrac{(a + b) - a(a + b)}{a + b} = 1 - a
\end{aligned}
$$
이고, $(1, 2)$ 성분은 $\tfrac{a}{a + b} - (1 - a - b)\tfrac{a}{a + b} = \tfrac{a(a + b)}{a + b} = a$이다. 같은 계산으로 $(2, 1)$ 성분은 $b$, $(2, 2)$ 성분은 $\tfrac{a}{a + b} + (1 - a - b)\tfrac{b}{a + b} = 1 - b$이다.

이제 $n$에 대한 [[mathematical-induction|수학적 귀납법]]으로 $P^n = W + s^n F$를 보인다. $n = 0$이면 $P^0 = I_2 = W + F$이고 $s^0 = 1$이다. $P^n = W + s^n F$이면, 거듭제곱의 정의 $P^{n+1} = P^n P$와 분배법칙, 스칼라배의 성질에 의해
$$
\begin{aligned}
P^{n+1} &= (W + s^n F)(W + sF) \\
&= W^2 + s\,WF \\
&\quad + s^n FW + s^{n+1} F^2 \\
&= W + s^{n+1} F
\end{aligned}
$$
이다.

(ii) $0 < a + b < 2$이면 $-1 < s < 1$, 곧 $|s| < 1$이다. [[geometric-sequence-limit|등비수열의 극한]]의 (1)에 의해 $(s^n)$은 $0$으로 수렴한다. (i)에 의해 $P^n$의 $(j, k)$ 성분은 $w_{j,k} + s^n f_{j,k}$이므로 [[limit-of-sum-and-product|극한의 합과 곱]]의 (5)에 의해 $n \ge 1$인 부분이 $w_{j,k}$로 수렴한다. 행렬열의 극한의 정의에 의해 $(P^n)_{n \ge 0}$은 $W$로 수렴한다.

(iii) $a = b = 0$이면 $P = I_2$이고, 거듭제곱의 (5)의 (iv)에 의해 $P^n = I_2$이다. $a = b = 1$이면 $P = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$이고 곱의 공식으로 $P^2 = I_2$이다. $n = 2m$이면 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 (5)의 (ii)와 (iv)에 의해 $P^n = (P^2)^m = (I_2)^m = I_2$이고, $n = 2m + 1$이면 $P^n = P^{2m} P = P$이다. [[even-and-odd|짝수와 홀수]]에서 받아들인 사실에 의해 $0$ 이상인 정수는 이 둘 가운데 하나의 꼴이다.

**(3)의 증명.** (i) $c_r$은 $r \times 1$, $w$는 $1 \times r$이므로 $c_r w$는 $r \times r$ 행렬이고 그 $(i, j)$ 성분은 $1 \cdot w_j = w_j \ge 0$이다. 행렬의 곱의 성질의 (1)과 (4), 확률벡터와 전이행렬의 (1)의 (ii)에 의해 $Pc_r = c_r (wc_r) = c_r I_1 = c_r$이므로 $P$는 전이행렬이다.

(ii) $P^1 = P$이다. $P^n = P$이면 $P^{n+1} = P^n P = PP = c_r (wc_r) w = c_r w = P$이다.

(iii) $u$가 확률벡터이면 $uc_r = I_1$이므로 $uP = (uc_r) w = I_1 w = w$이다.

**(4)의 증명.** (i) 성분은 모두 $0$ 이상이다. $1$번째 행의 합은 $e_{1,2} = 1$, $5$번째 행의 합은 $e_{5,4} = 1$이고, $k \in \{2, 3, 4\}$이면 $k$번째 행의 합은 $\tfrac{k - 1}{4} + \tfrac{5 - k}{4} = 1$이다.

(ii) $k \le 4$이면 $e_{k,k+1} = \tfrac{5 - k}{4} > 0$이고, $k \ge 2$이면 $e_{k,k-1} = \tfrac{k - 1}{4} > 0$이다. 따라서 [[accessible-states|갈 수 있는 상태]]의 정의($n = 1$)에 의해 $k$에서 $k + 1$로, $k$에서 $k - 1$로 갈 수 있다. $i < j$이면 $j - i$에 대한 귀납법과 갈 수 있는 상태의 (2)로 $i$에서 $j$로 갈 수 있고, $i > j$이면 같은 방법으로, $i = j$이면 그 (1)로 갈 수 있다.

(iii) $n + i + j$가 홀수인데 $(E^n)_{i,j} > 0$이라 하자. [[matrix-power-as-path-sum|행렬의 거듭제곱과 경로의 합]]의 (4)의 (ii)에 의해 $1 \le t \le n$인 모든 $t$에서 $e_{\omega(t-1), \omega(t)} > 0$인 $\omega \in \Omega_n(i, j)$가 있다. $E$의 양수인 성분은 $e_{k,k \pm 1}$꼴뿐이므로 모든 $t$에서 $\omega(t) - \omega(t-1)$은 $1$이거나 $-1$이고, 따라서 $\omega(t) - \omega(t-1) - 1$은 $0$이거나 $-2$, 곧 짝수이다. $t$에 대한 귀납법으로 $\omega(t) - \omega(0) - t$가 짝수임을 보인다. $t = 0$이면 $0 = 2 \cdot 0$이고, $\omega(t-1) - \omega(0) - (t-1) = 2c$, $\omega(t) - \omega(t-1) - 1 = 2c'$이면 $\omega(t) - \omega(0) - t = 2(c + c')$이다. $t = n$에서 $j - i - n$이 짝수이고, $n + i + j = (j - i - n) + 2(i + n)$도 짝수이다. 이것은 $n + i + j$가 홀수라는 것과 어긋난다([[even-and-odd|짝수와 홀수]]에서 받아들인 사실: 둘 다인 정수는 없다). 따라서 $(E^n)_{i,j} = 0$이다.

둘째 문장: $n$이 홀수이면 $n + 1 + 1$이 홀수이므로 $(E^n)_{1,1} = 0$이고, $n$이 짝수이면 $n + 1 + 2$가 홀수이므로 $(E^n)_{1,2} = 0$이다. 어느 경우에나 $E^n$은 $0$인 성분을 가지므로 $E^n > O$가 아니다.

**(5)의 증명.** (i) 성분은 모두 $0$ 이상이다. $1$번째와 $5$번째 행의 합은 $1$이고, $k \in \{2, 3, 4\}$이면 $\tfrac{1}{2} + \tfrac{1}{2} = 1$이다.

(ii) $1$번째 행에서 양수인 성분은 $d_{1,1}$뿐이다. $j \ne 1$이고 $(D^n)_{1,j} > 0$이면 경로의 합의 (4)의 (ii)에 의해 $1 \le t \le n$인 모든 $t$에서 $d_{\omega(t-1), \omega(t)} > 0$인 $\omega \in \Omega_n(1, j)$가 있다. $t$에 대한 귀납법으로 모든 $t$에서 $\omega(t) = 1$이다($\omega(0) = 1$이고, $\omega(t-1) = 1$이면 $d_{1, \omega(t)} > 0$이므로 $\omega(t) = 1$). 그러면 $j = \omega(n) = 1$이 되어 어긋난다. 따라서 $j \ne 1$이면 $(D^n)_{1,j} = 0$이다. 확률벡터와 전이행렬의 (2)에 의해 $D^n$은 전이행렬이므로 $1$번째 행의 합이 $1$이고, 나머지 성분이 $0$이므로 [[finite-sum-of-vectors|벡터의 유한 합]]의 (H7)에 의해 그 합은 $(D^n)_{1,1}$이다. 곧 $(D^n)_{1,1} = 1$이다. $5$번째 행도 같다. 마지막 문장은 갈 수 있다는 정의에서 나온다.

(iii) $d_{2,1}$, $d_{3,2}$, $d_{4,5}$가 양수이므로 $2$에서 $1$로, $3$에서 $2$로, $4$에서 $5$로 갈 수 있다. 갈 수 있는 상태의 (5)의 (i)에 의해 $1$과 $5$에서 $\{1, 5\}$에 갈 수 있고, 그 (5)의 (iv)에 의해 $2$, $4$에서, 다시 $3$에서 $\{1, 5\}$에 갈 수 있다. $1$에서 $2$로 갈 수 없다는 것은 (ii)이다.
:::

## 예시와 반례

:::example[두 상태에서 a = 1/4, b = 1/2]
(2)에 $a = \tfrac{1}{4}$, $b = \tfrac{1}{2}$을 넣으면 $s = \tfrac{1}{4}$이고 $W$의 두 행은 모두 $\begin{pmatrix} \tfrac{2}{3} & \tfrac{1}{3} \end{pmatrix}$입니다. $n = 2$이면
$$
\begin{aligned}
(P^2)_{1,1} &= \tfrac{2}{3} + \tfrac{1}{16} \cdot \tfrac{1}{3} = \tfrac{11}{16}, \\
(P^2)_{2,1} &= \tfrac{2}{3} - \tfrac{1}{16} \cdot \tfrac{2}{3} = \tfrac{5}{8}
\end{aligned}
$$
이고, 곱의 공식으로 직접 계산해도 $(P^2)_{1,1} = \tfrac{9}{16} + \tfrac{1}{8} = \tfrac{11}{16}$, $(P^2)_{2,1} = \tfrac{3}{8} + \tfrac{1}{4} = \tfrac{5}{8}$입니다. $n$이 커지면 $(P^n)_{1,1}$과 $(P^n)_{2,1}$은 둘 다 $\tfrac{2}{3}$으로 다가갑니다.
:::

:::counterexample[두 상태에서 a + b 가 0 이거나 2 인 경우]
(2)의 (ii)의 가정 $0 < a + b < 2$는 빼면 안 됩니다. $a = b = 0$이면 $W$가 정의되지 않고 $P^n = I_2$는 $I_2$로 수렴합니다. 이 극한의 두 행은 서로 다릅니다. $a = b = 1$이면 $W$의 두 행은 $\begin{pmatrix} \tfrac{1}{2} & \tfrac{1}{2} \end{pmatrix}$이지만 (iii)에 의해 $(P^n)_{1,1}$은 $n$이 짝수이면 $1$, 홀수이면 $0$입니다. $(P^n)_{1,1}$이 수렴한다면 $n$번째 항이 $2(P^n)_{1,1} - 1$인 수열, 곧 짝수 번째 항이 $1$이고 홀수 번째 항이 $-1$인 수열도 [[limit-of-sum-and-product|극한의 합과 곱]]의 (5)에 의해 수렴해야 하는데, 이 수열은 [[basic-limits|기본 극한]]의 (3)에 의해 발산합니다. 따라서 $(P^n)$은 수렴하지 않습니다.
:::

## 확인 질문

:::check[오즈의 날씨에서 맑은 날(상태 2)에서 다음날 맑을 수 있는가? 이틀 뒤에는?]
다음날은 안 됩니다. $p_{2,2} = 0$이기 때문입니다. 이틀 뒤에는 됩니다. (1)에 의해 $(P^2)_{2,2} = \tfrac{1}{4} > 0$이고, 경로의 합으로 보면 $\Omega_2(2, 2)$의 경로 가운데 $2, 1, 2$와 $2, 3, 2$를 따른 곱이 $\tfrac{1}{2} \cdot \tfrac{1}{4} = \tfrac{1}{8}$씩이고 $2, 2, 2$를 따른 곱은 $0$입니다.
:::

:::check[에렌페스트 모형에서 상태 1 에서 상태 3 으로 세 단계에 갈 수 있는가?]
없습니다. $n + i + j = 3 + 1 + 3 = 7$이 홀수이므로 (4)의 (iii)에 의해 $(E^3)_{1,3} = 0$입니다. 두 단계에는 갈 수 있습니다. $e_{1,2} e_{2,3} = 1 \cdot \tfrac{3}{4} > 0$이므로 경로의 합의 (4)의 (i)에 의해 $(E^2)_{1,3} \ge \tfrac{3}{4} > 0$입니다.
:::
