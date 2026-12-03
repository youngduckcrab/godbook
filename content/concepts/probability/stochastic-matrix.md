---
title: 확률벡터와 전이행렬
title_en: Probability Vectors and Transition Matrices
aliases: [확률행렬, 확률벡터, 전이행렬, 성분별 순서, stochastic matrix, transition matrix, probability vector, entrywise order]
kind: definition
field: probability
msc: ["60J10", "15B51"]
level: undergrad
summary: 성분이 0 이상이고 합이 1 인 1 × r 행렬을 확률벡터, 성분이 0 이상이고 각 행의 합이 1 인 r × r 행렬을 전이행렬이라 정의하고, 전이행렬의 곱과 거듭제곱이 전이행렬이라는 것, 확률벡터에 전이행렬을 곱하면 확률벡터라는 것, 행렬의 성분별 순서가 성분이 0 이상인 행렬을 곱해도 유지된다는 것, 전이행렬을 곱한 r × 1 행렬의 성분이 원래 성분의 최솟값과 최댓값 사이에 있다는 것을 증명한다.
requires: [matrix, transpose, matrix-product, matrix-product-properties, power-of-linear-map, finite-sum-of-vectors, sum-over-a-finite-set, maximum-of-finite-set, image-of-finite-set, finite-set, real-function-space, real-number-arithmetic, order-properties-of-reals, mathematical-induction]
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 11.1절 Introduction, 소절 Specifying a Markov Chain (p.405–406), 소절 Transition Matrix 와 Example 11.1 (p.406), probability vector 의 정의 (p.407), Theorem 11.2 (p.409); 11.1절 연습문제 7 (p.414); 11.2절 Theorem 11.5 (p.419); 11.3절 Theorem 11.7 뒤 문단 (p.434), Theorem 11.8 (p.435), 연습문제 1, 27 (p.442, 445); 11.4절 Lemma 11.1 (p.448), 연습문제 1 (p.451)
    checked: original
    note: "출처는 상태의 집합 S = {s_1, …, s_r} 위에서 p_ij 를 s_i 에서 s_j 로 가는 확률로 두고(p.405), 그것을 늘어놓은 정사각 배열을 transition matrix 라 부른다(p.406). 각 행의 합이 1 이라는 것은 정의에 적지 않고, 11.3절의 Theorem 11.7 뒤 문단(p.434)에서 'each row of P is a probability vector' 라고 쓴다. 이 항목은 행의 합이 1 이라는 조건을 정의에 넣고 상태를 번호 1, …, r 로 쓴다. 확률벡터의 정의 'a row vector whose entries are non-negative and sum to 1'(p.407)은 이 항목의 정의와 같고, 이 사이트에서는 행벡터를 1 × r 행렬로 둔다. 이름 '확률행렬'(stochastic matrix)은 출처에 나오지 않는다(검색어 'stochastic' 은 참고문헌의 책 제목에만 걸리고, 'stochastic matri' 는 0건이다). 모든 성분이 1 인 열 c_r 는 출처의 Theorem 11.5(p.419)와 Theorem 11.8(p.435)의 'column vector all of whose entries/components are 1' c 와 같고, (1)의 Pc_r = c_r 는 Theorem 11.8 의 (b) 'Pc = c' 의 앞부분과 같다. (2)와 (3)은 출처가 Theorem 11.1, 11.2 에서 P^n 과 uP^n 을 쓰며 말없이 쓰는 사실이고, 출처는 이 둘을 명제로 따로 적지 않는다(11.1절의 본문과 연습문제 1–19 를 처음부터 읽었고, 검색어 'product of (two )?transition', 'is (also )?a transition matrix' 는 0건, '(is|are) probability vector' 는 p.407 의 정의와 p.434 의 문장 두 곳뿐이다). (5)는 Theorem 11.7 뒤 문단(p.434)의 'Py replaces y by averages of its components' 와 Lemma 11.1(p.448)의 증명 첫 문장이 말로 쓰는 사실을 부등식으로 적은 것이다. 출처의 Lemma 11.1 은 성분이 모두 양수인 전이행렬에 대해 최댓값과 최솟값의 차가 줄어드는 정도까지 어림한다. 확인 질문 '성분에 0 이 있는 전이행렬의 제곱은 성분이 모두 양수일 수 있는가?' 는 출처의 Example 11.1 의 P(p_22 = 0)와 그 거듭제곱의 표(p.408, Table 11.1)가 보여 주는 것과 같은 현상이고, 11.3절 소절 Regular Markov Chains 첫 문단(p.434)은 이 P 가 p_NN = 0 이지만 P² 에는 0 이 없다고 적는다. 그 확인 질문의 P 는 11.3절 연습문제 1(b)(p.442)의 행렬에서 두 상태의 번호를 바꾼 것이고, P = I₂ 는 11.1절 연습문제 7(p.414)의 첫째 행렬이며, 그 확인 질문의 P² 는 11.4절 연습문제 1(p.451)의 P 와 같은 행렬이다. 확인 질문 '두 전이행렬의 평균도 전이행렬인가?' 의 t = 1/2, P' = I 인 경우는 11.3절 연습문제 27(p.445)의 (1/2)(I + P) 이고, 출처는 그것이 (정칙 연쇄의) 전이행렬이라는 것을 보이라고 한다. 그 확인 질문의 P' 는 11.1절 연습문제 7(p.414)의 둘째 행렬과 같다. 반례 '열의 합이 1 인 행렬' 에 관해, Hefferon 의 Topic 'Markov Chains' 는 transition matrix(stochastic matrix)를 열의 합이 1 인 행렬로 정의한다(아래 둘째 출처)."
  - ref: hefferon-linear-algebra
    loc: 3장 Topic 'Markov Chains', src/map/markov.tex:135–147
    checked: original
    note: "Hefferon 은 확률벡터를 열벡터로 쓰고 transition matrix 또는 stochastic matrix 를 'entries are nonnegative reals and whose columns sum to 1' 인 행렬로 정의한다(src/map/markov.tex:141–147). 이 항목과 출처 Grinstead 는 행의 합이 1 인 관례를 쓰므로, Hefferon 의 전이행렬은 이 항목의 전이행렬을 전치한 것이다. 반례 '열의 합이 1 인 행렬' 의 행렬은 Hefferon 의 관례로는 전이행렬이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 이름의 부정 주장('stochastic' 은 참고문헌 1건)을 출처 전체에서 다시 찾고, Hefferon 원본 경로를 커밋 a8f619d 의 파일과 대조해 표본 확인했다."
added: 2026-12-03
---

:::statement
행렬, 성분 $a_{j,k}$, $M_{m \times n}$, 덧셈과 스칼라배, 영행렬 $O$, 단위행렬 $I_n$은 [[matrix|행렬]]의 것이고, 행렬의 곱은 [[matrix-product|행렬의 곱]], 정사각행렬의 $k$제곱 $A^k$($k$는 $0$ 이상인 정수)는 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 행렬의 거듭제곱이다. 실수의 열의 합 $a_1 + \cdots + a_n$은 [[finite-sum-of-vectors|벡터의 유한 합]]의 실수의 합이고, 실수의 공집합이 아닌 유한 부분집합의 최댓값 $\max$와 최솟값 $\min$은 [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 것이다. 아래에서 $r$은 자연수이다.

**줄여 쓰는 성분.** $1 \times r$ 행렬 $u$의 성분 $u_{1,j}$를 $u_j$로, $r \times 1$ 행렬 $y$의 성분 $y_{k,1}$을 $y_k$로 줄여 쓴다. 곱 $uP$, $Py$처럼 식으로 나타낸 행렬도 $(uP)_j$, $(Py)_k$로 줄여 쓴다. 모든 성분이 $1$인 $r \times 1$ 행렬을 $c_r$로 쓴다.

**확률벡터.** $1 \times r$ 행렬 $u$가 **확률벡터**(probability vector)인 것은 정확히 모든 $j \in \{1, \dots, r\}$에서 $u_j \ge 0$이고 $u_1 + \cdots + u_r = 1$일 때이다.

**전이행렬.** $r \times r$ 행렬 $P$가 **전이행렬**(transition matrix)인 것은 정확히 모든 $i, j \in \{1, \dots, r\}$에서 $p_{i,j} \ge 0$이고, 모든 $i \in \{1, \dots, r\}$에서 $i$번째 행의 성분의 합 $p_{i,1} + \cdots + p_{i,r}$가 $1$일 때이다. 전이행렬을 **확률행렬**(stochastic matrix)이라고도 한다. $r \times r$ 전이행렬을 다룰 때 행과 열의 번호 $1, \dots, r$을 **상태**(state)라 부른다.

**성분별 순서.** $m$, $n$이 자연수이고 $A$, $B$가 $m \times n$ 행렬이라 하자. 모든 $j \in \{1, \dots, m\}$와 $k \in \{1, \dots, n\}$에서 $a_{j,k} \le b_{j,k}$일 때 $A \le B$ 또는 $B \ge A$로 쓴다. 따라서 $A \ge O$($O$는 $m \times n$ 영행렬)는 $A$의 모든 성분이 $0$ 이상이라는 뜻이다. $A$의 모든 성분이 양수일 때 $A > O$로 쓴다.

다음이 성립한다. 아래에서 $P$, $P'$은 $r \times r$ 행렬이고 $u$는 $1 \times r$ 행렬이다.

1. (행의 합과 $c_r$)
   - (i) 모든 $i \in \{1, \dots, r\}$에서 $(Pc_r)_i = p_{i,1} + \cdots + p_{i,r}$이다. 따라서 $P$가 전이행렬인 것은 정확히 $P \ge O$이고 $Pc_r = c_r$일 때이다.
   - (ii) $uc_r$은 $1 \times 1$ 행렬이고 그 성분은 $u_1 + \cdots + u_r$이다. 따라서 $u$가 확률벡터인 것은 정확히 $u \ge O$이고 $uc_r = I_1$일 때이다.
   - (iii) $P$가 전이행렬이면 모든 $i$, $j$에서 $0 \le p_{i,j} \le 1$이다. $u$가 확률벡터이면 모든 $j$에서 $0 \le u_j \le 1$이다.
2. (곱과 거듭제곱) $P$와 $P'$이 전이행렬이면 $PP'$도 전이행렬이다. $P$가 전이행렬이면 $0$ 이상인 모든 정수 $k$에서 $P^k$도 전이행렬이다. 특히 $I_r$는 전이행렬이다.
3. (확률벡터에 곱하기) $u$가 확률벡터이고 $P$가 전이행렬이면 $uP$는 확률벡터이다. 따라서 $0$ 이상인 모든 정수 $k$에서 $uP^k$도 확률벡터이다.
4. (성분별 순서) $m$, $n$, $l$, $s$가 자연수이고 $A$, $B$, $E$, $F$가 $m \times n$ 행렬, $C$가 $l \times m$ 행렬, $D$가 $n \times s$ 행렬, $t$가 실수라 하자.
   - (i) $A \le B$이고 $C \ge O$이면 $CA \le CB$이다. $A \le B$이고 $D \ge O$이면 $AD \le BD$이다.
   - (ii) $A \ge O$이고 $D \ge O$이면 $AD \ge O$이다. 특히 $n \times n$ 행렬 $G$가 $G \ge O$이면 $0$ 이상인 모든 정수 $k$에서 $G^k \ge O$이다.
   - (iii) $A \le A$이다. $A \le B$이고 $B \le A$이면 $A = B$이다. $A \le B$이고 $B \le E$이면 $A \le E$이다. $A \le B$이고 $E \le F$이면 $A + E \le B + F$이다. $A \le B$이고 $t \ge 0$이면 $tA \le tB$이다. $A \le B$인 것은 정확히 $B - A \ge O$일 때이다.
5. (평균) $P$가 전이행렬이고 $y$가 $r \times 1$ 행렬이라 하자. 집합 $\{y_1, \dots, y_r\}$, 곧 $\{y_k : k \in \{1, \dots, r\}\}$는 공집합이 아닌 유한집합이고, 모든 $i \in \{1, \dots, r\}$에서
   $$
   \begin{aligned}
   &\min\{y_1, \dots, y_r\} \\
   &\quad \le (Py)_i \\
   &\quad \le \max\{y_1, \dots, y_r\}
   \end{aligned}
   $$
   이다. 따라서 $\max\{(Py)_1, \dots, (Py)_r\} \le \max\{y_1, \dots, y_r\}$이고 $\min\{y_1, \dots, y_r\} \le \min\{(Py)_1, \dots, (Py)_r\}$이다.
6. ($r = 1$) $r = 1$이면 전이행렬은 $I_1$ 하나뿐이고, 확률벡터도 $I_1$ 하나뿐이다.
:::

:::english
Matrices, entries $a_{j,k}$, $M_{m \times n}$, addition and scalar multiplication, the zero matrix $O$ and the identity matrix $I_n$ are as in the entry on matrices; matrix products are as in the entry on the matrix product, and the $k$th power $A^k$ of a square matrix ($k$ a nonnegative integer) is the matrix power of the entry on powers of linear maps and matrices. The sum $a_1 + \cdots + a_n$ of a finite sequence of reals is the sum of reals from the entry on finite sums of vectors, and the maximum $\max$ and minimum $\min$ of a nonempty finite subset of the reals are as in the entry on the maximum of a finite set. Below, $r$ is a natural number.

**Abbreviated entries.** For a $1 \times r$ matrix $u$ we write $u_j$ for the entry $u_{1,j}$, and for an $r \times 1$ matrix $y$ we write $y_k$ for the entry $y_{k,1}$. For matrices given by expressions, such as the products $uP$ and $Py$, we likewise write $(uP)_j$ and $(Py)_k$. The $r \times 1$ matrix all of whose entries are $1$ is denoted $c_r$.

**Probability vector.** A $1 \times r$ matrix $u$ is a **probability vector** exactly when $u_j \ge 0$ for all $j \in \{1, \dots, r\}$ and $u_1 + \cdots + u_r = 1$.

**Transition matrix.** An $r \times r$ matrix $P$ is a **transition matrix** exactly when $p_{i,j} \ge 0$ for all $i, j \in \{1, \dots, r\}$ and, for every $i \in \{1, \dots, r\}$, the sum $p_{i,1} + \cdots + p_{i,r}$ of the entries of the $i$th row is $1$. A transition matrix is also called a **stochastic matrix**. When dealing with an $r \times r$ transition matrix, the row and column indices $1, \dots, r$ are called **states**.

**Entrywise order.** Let $m$, $n$ be natural numbers and $A$, $B$ be $m \times n$ matrices. We write $A \le B$, or $B \ge A$, when $a_{j,k} \le b_{j,k}$ for all $j \in \{1, \dots, m\}$ and $k \in \{1, \dots, n\}$. Thus $A \ge O$ ($O$ the $m \times n$ zero matrix) means that every entry of $A$ is nonnegative. We write $A > O$ when every entry of $A$ is positive.

The following hold. Below, $P$, $P'$ are $r \times r$ matrices and $u$ is a $1 \times r$ matrix.

1. (Row sums and $c_r$)
   - (i) For all $i \in \{1, \dots, r\}$, $(Pc_r)_i = p_{i,1} + \cdots + p_{i,r}$. Hence $P$ is a transition matrix exactly when $P \ge O$ and $Pc_r = c_r$.
   - (ii) $uc_r$ is a $1 \times 1$ matrix whose entry is $u_1 + \cdots + u_r$. Hence $u$ is a probability vector exactly when $u \ge O$ and $uc_r = I_1$.
   - (iii) If $P$ is a transition matrix, then $0 \le p_{i,j} \le 1$ for all $i$, $j$. If $u$ is a probability vector, then $0 \le u_j \le 1$ for all $j$.
2. (Products and powers) If $P$ and $P'$ are transition matrices, so is $PP'$. If $P$ is a transition matrix, then $P^k$ is a transition matrix for every nonnegative integer $k$. In particular, $I_r$ is a transition matrix.
3. (Multiplying a probability vector) If $u$ is a probability vector and $P$ is a transition matrix, then $uP$ is a probability vector. Hence $uP^k$ is a probability vector for every nonnegative integer $k$.
4. (Entrywise order) Let $m$, $n$, $l$, $s$ be natural numbers, let $A$, $B$, $E$, $F$ be $m \times n$ matrices, $C$ an $l \times m$ matrix, $D$ an $n \times s$ matrix, and $t$ a real number.
   - (i) If $A \le B$ and $C \ge O$, then $CA \le CB$. If $A \le B$ and $D \ge O$, then $AD \le BD$.
   - (ii) If $A \ge O$ and $D \ge O$, then $AD \ge O$. In particular, if an $n \times n$ matrix $G$ satisfies $G \ge O$, then $G^k \ge O$ for every nonnegative integer $k$.
   - (iii) $A \le A$. If $A \le B$ and $B \le A$, then $A = B$. If $A \le B$ and $B \le E$, then $A \le E$. If $A \le B$ and $E \le F$, then $A + E \le B + F$. If $A \le B$ and $t \ge 0$, then $tA \le tB$. $A \le B$ exactly when $B - A \ge O$.
5. (Averages) Let $P$ be a transition matrix and $y$ an $r \times 1$ matrix. The set $\{y_1, \dots, y_r\}$, that is, $\{y_k : k \in \{1, \dots, r\}\}$, is a nonempty finite set, and for all $i \in \{1, \dots, r\}$
   $$
   \begin{aligned}
   &\min\{y_1, \dots, y_r\} \\
   &\quad \le (Py)_i \\
   &\quad \le \max\{y_1, \dots, y_r\}.
   \end{aligned}
   $$
   Hence $\max\{(Py)_1, \dots, (Py)_r\} \le \max\{y_1, \dots, y_r\}$ and $\min\{y_1, \dots, y_r\} \le \min\{(Py)_1, \dots, (Py)_r\}$.
6. ($r = 1$) If $r = 1$, the only transition matrix is $I_1$, and the only probability vector is also $I_1$.
:::

## 직관

어떤 사람이 매일 점심을 세 식당 가운데 한 곳에서 먹는다고 합시다. 오늘 간 식당이 $i$번이면 내일 $j$번 식당에 가는 비율을 $p_{i,j}$로 적어 $3 \times 3$ 표를 만듭니다. 한 행은 "오늘 $i$번에 갔을 때 내일의 배분"이므로 성분은 $0$ 이상이고, 내일은 어딘가에 가므로 행의 성분을 더하면 $1$입니다. 이 표가 전이행렬이고, 식당이 상태입니다. "오늘 어느 식당에 있을 비율"을 적은 한 줄이 확률벡터입니다. 이 비유에서 "비율"은 아직 이름일 뿐이고, 확률공간 위의 확률로 읽는 것은 이 항목이 하는 일이 아닙니다.

$u$가 오늘의 배분이면 $uP$의 $j$번째 성분 $u_1 p_{1,j} + \cdots + u_r p_{r,j}$는 "오늘 $k$번에 있었고 내일 $j$번으로 가는 몫"을 모든 $k$에 대해 더한 것이므로 내일의 배분입니다((3)). 같은 셈을 두 번 하면 오늘 $i$번에 있던 사람의 모레의 배분이 $P^2$의 $i$번째 행이 되고, (2)는 이 행의 합도 $1$이라는 것입니다. 행의 합이 $1$이라는 조건은 $Pc_r = c_r$ 한 줄로 쓸 수 있고((1)), 곱의 결합법칙만으로 $PP'$과 $uP$에 그대로 옮겨 갑니다.

$P$를 오른쪽에서 $r \times 1$ 행렬 $y$에 곱하면 $(Py)_i$는 $y_1, \dots, y_r$을 $i$번째 행의 성분을 무게로 하여 평균한 값입니다. 무게가 $0$ 이상이고 합이 $1$이므로 평균은 가장 작은 값과 가장 큰 값 사이에 있습니다((5)). 그래서 $P$를 거듭 곱하면 $y$의 성분들의 범위가 넓어지지 않습니다. 무게가 음수일 수 있으면 이 성질이 깨집니다(아래 반례).

## 성질의 증명

:::proof
실수의 열의 합에 관해 다음을 쓴다. 길이 $n$인 실수의 열 $a_1, \dots, a_n$의 합은 [[sum-over-a-finite-set|유한집합 위의 합]]의 (2)의 (ii)에 의해 $\sum_{x \in \{1, \dots, n\}} a(x)$와 같다.

- (S1) 길이 $n$인 실수의 열 $a$, $b$가 모든 $i$에서 $a_i \le b_i$이면 $a_1 + \cdots + a_n \le b_1 + \cdots + b_n$이다. (위의 일치와 유한집합 위의 합의 (4)의 (ii).) 특히 모든 $i$에서 $0 \le b_i$이면 $0 \le b_1 + \cdots + b_n$이다(모든 항이 $0$인 열의 합은 [[finite-sum-of-vectors|벡터의 유한 합]]의 (H5)에 의해 $0$이다).
- (S2) 실수 $t$에 대하여 $t(a_1 + \cdots + a_n) = ta_1 + \cdots + ta_n$이다. (벡터의 유한 합의 (H4)를 벡터공간 $\mathbb{R}$에 쓴다. $\mathbb{R}$의 스칼라배는 실수의 곱이다.)

행렬의 같음은 [[matrix|행렬]]의 (2)로, 성분의 덧셈·스칼라배는 그 (1)로, 곱의 성분은 [[matrix-product|행렬의 곱]]의 (2)로 계산한다. 실수의 부등식은 [[order-properties-of-reals|실수의 순서의 성질]]의 번호로 인용한다. (4)를 먼저 증명한다.

**(4)의 증명.** (i) $j \in \{1, \dots, l\}$, $k \in \{1, \dots, n\}$이라 하자. $(CA)_{j,k} = c_{j,1} a_{1,k} + \cdots + c_{j,m} a_{m,k}$이다. 각 $h \in \{1, \dots, m\}$에서 $c_{j,h} \ge 0$이고 $a_{h,k} \le b_{h,k}$이므로 순서의 성질 (4)의 (iii)과 [[real-number-arithmetic|실수의 계산 법칙]]의 (K1)에 의해 $c_{j,h} a_{h,k} \le c_{j,h} b_{h,k}$이다. (S1)에 의해 $(CA)_{j,k} \le (CB)_{j,k}$이다. 따라서 $CA \le CB$이다. $AD \le BD$도 같은 계산이다. $j \in \{1, \dots, m\}$, $k \in \{1, \dots, s\}$에서 $(AD)_{j,k} = a_{j,1} d_{1,k} + \cdots + a_{j,n} d_{n,k}$이고, 각 $h$에서 $d_{h,k} \ge 0$, $a_{j,h} \le b_{j,h}$이므로 순서의 성질 (4)의 (iii)에 의해 $a_{j,h} d_{h,k} \le b_{j,h} d_{h,k}$이며, (S1)에 의해 $(AD)_{j,k} \le (BD)_{j,k}$이다.

(ii) 각 $h$에서 $a_{j,h} \ge 0$, $d_{h,k} \ge 0$이므로 순서의 성질 (4)의 (iv)에 의해 $a_{j,h} d_{h,k} \ge 0$이고, (S1)에 의해 $(AD)_{j,k} \ge 0$이다. 거듭제곱은 $k$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $G^0 = I_n$의 성분은 $0$이거나 $1$이고 $0 \le 0$, $0 \le 1$이므로(순서의 성질 (1)의 (iv), (5)의 (ii)) $G^0 \ge O$이다. $G^k \ge O$이면 $G^{k+1} = G^k G$는 앞 문장에 의해 $O$ 이상이다.

(iii) 모두 성분마다의 부등식에서 나온다. $a_{j,k} \le a_{j,k}$(순서의 성질 (1)의 (iv)), $a_{j,k} \le b_{j,k}$이고 $b_{j,k} \le a_{j,k}$이면 $a_{j,k} = b_{j,k}$(순서의 성질 (1)의 (ii))이므로 행렬의 (2)에 의해 $A = B$, 추이성은 순서의 성질 (1)의 (v), 합은 $(A + E)_{j,k} = a_{j,k} + e_{j,k}$와 순서의 성질 (2)의 (iii), 스칼라배는 $(tA)_{j,k} = t a_{j,k}$와 순서의 성질 (4)의 (iii)과 (K1)이다. 마지막으로 $B - A = B + (-A)$의 $(j, k)$ 성분은 행렬의 (1)에 의해 $b_{j,k} + (-a_{j,k}) = b_{j,k} - a_{j,k}$이고, 순서의 성질 (3)의 (i)에 의해 $a_{j,k} \le b_{j,k}$인 것은 정확히 $0 \le b_{j,k} - a_{j,k}$일 때이다.

**(1)의 증명.** (i) $Pc_r$은 $r \times 1$ 행렬이고 $(Pc_r)_i = p_{i,1} \cdot 1 + \cdots + p_{i,r} \cdot 1 = p_{i,1} + \cdots + p_{i,r}$이다((K4)). 행렬의 (2)에 의해 $Pc_r = c_r$인 것은 정확히 모든 $i$에서 $(Pc_r)_i = 1$일 때, 곧 모든 행의 합이 $1$일 때이다. $P \ge O$는 모든 성분이 $0$ 이상이라는 것이므로 둘을 합치면 전이행렬의 정의이다.

(ii) $u$는 $1 \times r$, $c_r$은 $r \times 1$이므로 $uc_r$은 $1 \times 1$ 행렬이고 그 성분은 $u_1 \cdot 1 + \cdots + u_r \cdot 1 = u_1 + \cdots + u_r$이다. $I_1$은 성분이 $1$인 $1 \times 1$ 행렬이므로(행렬의 (6)), 행렬의 (2)에 의해 $uc_r = I_1$인 것은 정확히 $u_1 + \cdots + u_r = 1$일 때이다.

(iii) $P$가 전이행렬이고 $i$, $j$가 주어졌다고 하자. $p_{i,j} \ge 0$은 정의이다. $A = \{1, \dots, r\}$, $E = \{j\}$, $f(k) = p_{i,k}$로 두면 $A - E$의 모든 $k$에서 $f(k) \ge 0$이므로 유한집합 위의 합의 (5)의 (iii)과 (1)의 (iii)에 의해 $p_{i,j} = \sum_{x \in E} f(x) \le \sum_{x \in A} f(x)$이고, 오른쪽은 위의 일치에 의해 $p_{i,1} + \cdots + p_{i,r} = 1$이다. 확률벡터도 $f(k) = u_k$로 같은 계산이다.

**(2)의 증명.** $P$, $P'$이 전이행렬이면 (1)의 (i)에 의해 $P \ge O$, $P' \ge O$, $Pc_r = c_r$, $P'c_r = c_r$이다. (4)의 (ii)에 의해 $PP' \ge O$이고, [[matrix-product-properties|행렬의 곱의 성질]]의 (1)에 의해 $(PP')c_r = P(P'c_r) = Pc_r = c_r$이다. (1)의 (i)에 의해 $PP'$은 전이행렬이다. $I_r \ge O$이고 행렬의 곱의 성질의 (4)에 의해 $I_r c_r = c_r$이므로 $I_r$는 전이행렬이다. 거듭제곱은 $k$에 대한 귀납법으로 보인다. $P^0 = I_r$는 전이행렬이고, $P^k$가 전이행렬이면 $P^{k+1} = P^k P$는 두 전이행렬의 곱이므로 전이행렬이다.

**(3)의 증명.** (1)에 의해 $u \ge O$, $uc_r = I_1$이고 $P \ge O$, $Pc_r = c_r$이다. (4)의 (ii)에 의해 $uP \ge O$이고 $(uP)c_r = u(Pc_r) = uc_r = I_1$이므로 (1)의 (ii)에 의해 $uP$는 확률벡터이다. (2)에 의해 $P^k$가 전이행렬이므로 $uP^k$도 확률벡터이다.

**(5)의 증명.** 각 $k \in \{1, \dots, r\}$에 실수 $y_k$가 정해지므로 [[real-function-space|실숫값 함수의 공간]]의 (G)에 의해 $k$에서의 값이 $y_k$인 함수 $g : \{1, \dots, r\} \to \mathbb{R}$가 있고, $\{y_1, \dots, y_r\}$은 그 상 $g(\{1, \dots, r\})$이다. [[finite-set|유한집합]] $\{1, \dots, r\}$의 상이므로 [[image-of-finite-set|유한집합의 상]]의 (1)에 의해 유한집합이고, $y_1$을 원소로 가지므로 공집합이 아니다. $M = \max\{y_1, \dots, y_r\}$, $m = \min\{y_1, \dots, y_r\}$로 두자. [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (5)를 $c = M$에 쓰면 $M \le M$이므로 모든 $k$에서 $y_k \le M$이고, 같은 방법으로 모든 $k$에서 $m \le y_k$이다.

$i$를 고정하자. 각 $k$에서 $p_{i,k} \ge 0$이고 $y_k \le M$이므로 순서의 성질 (4)의 (iii)과 (K1)에 의해 $p_{i,k} y_k \le p_{i,k} M$이다. (S1), (S2)와 (K1)에 의해
$$
\begin{aligned}
(Py)_i &= p_{i,1} y_1 + \cdots + p_{i,r} y_r \\
&\le p_{i,1} M + \cdots + p_{i,r} M \\
&= M (p_{i,1} + \cdots + p_{i,r}) = M
\end{aligned}
$$
이다. 같은 방법으로 $m \le (Py)_i$이다. 이것이 모든 $i$에서 성립하므로, 앞 문단과 같은 이유로 $\{(Py)_1, \dots, (Py)_r\}$은 공집합이 아닌 유한집합이고, 최댓값과 최솟값의 (5)에 의해 $\max\{(Py)_1, \dots, (Py)_r\} \le M$, $m \le \min\{(Py)_1, \dots, (Py)_r\}$이다.

**(6)의 증명.** $r = 1$이고 $P$가 전이행렬이면 $P$의 성분은 $p_{1,1}$ 하나이고, 길이 $1$인 열의 합은 그 항이므로(벡터의 유한 합의 (H0)) 행의 합의 조건은 $p_{1,1} = 1$이다. 행렬의 (6)에 의해 $I_1$은 성분이 $1$인 $1 \times 1$ 행렬이므로 행렬의 (2)에 의해 $P = I_1$이다. 거꾸로 (2)에 의해 $I_1$은 전이행렬이다. $1 \times 1$ 확률벡터도 같은 이유로 성분이 $1$이어야 하므로 $I_1$이고, $I_1$의 성분 $1$은 $0$ 이상이고 합이 $1$이므로 $I_1$은 확률벡터이다.
:::

## 예시와 반례

:::example[식당 세 곳의 전이행렬]
$$
P = \begin{pmatrix} 0 & \tfrac{2}{3} & \tfrac{1}{3} \\ \tfrac{1}{2} & 0 & \tfrac{1}{2} \\ 1 & 0 & 0 \end{pmatrix}
$$
은 성분이 $0$ 이상이고 행의 합이 $\tfrac{2}{3} + \tfrac{1}{3} = 1$, $\tfrac{1}{2} + \tfrac{1}{2} = 1$, $1$이므로 $3 \times 3$ 전이행렬입니다. 성분마다 행렬의 곱을 계산하면
$$
P^2 = \begin{pmatrix} \tfrac{2}{3} & 0 & \tfrac{1}{3} \\ \tfrac{1}{2} & \tfrac{1}{3} & \tfrac{1}{6} \\ 0 & \tfrac{2}{3} & \tfrac{1}{3} \end{pmatrix}
$$
이고, 행의 합은 모두 $1$입니다((2)). 확률벡터 $u = \begin{pmatrix} \tfrac{1}{2} & \tfrac{1}{2} & 0 \end{pmatrix}$에 곱하면 $uP = \begin{pmatrix} \tfrac{1}{4} & \tfrac{1}{3} & \tfrac{5}{12} \end{pmatrix}$이고, 성분의 합은 $\tfrac{3}{12} + \tfrac{4}{12} + \tfrac{5}{12} = 1$입니다((3)).

오른쪽에서 $3 \times 1$ 행렬 $y = \begin{pmatrix} 3 & 0 & 6 \end{pmatrix}^T$([[transpose|전치]])를 곱하면 $Py = \begin{pmatrix} 2 & \tfrac{9}{2} & 3 \end{pmatrix}^T$이고 $P^2 y = P(Py) = \begin{pmatrix} 4 & \tfrac{5}{2} & 2 \end{pmatrix}^T$입니다. 성분의 범위가 $0$부터 $6$까지, $2$부터 $\tfrac{9}{2}$까지, $2$부터 $4$까지로 넓어지지 않습니다((5)). 범위가 이 예처럼 매번 좁아지는지는 (5)가 말하지 않습니다. $P = I_3$이면 $Py = y$여서 범위가 그대로입니다.
:::

:::counterexample[음의 성분이 있는 행렬]
$$
A = \begin{pmatrix} 2 & -1 \\ 0 & 1 \end{pmatrix}
$$
는 행의 합이 $2 + (-1) = 1$과 $0 + 1 = 1$이어서 $Ac_2 = c_2$이지만, 성분 $-1$ 때문에 전이행렬이 아닙니다. 확률벡터 $u = \begin{pmatrix} 1 & 0 \end{pmatrix}$에 곱하면 $uA = \begin{pmatrix} 2 & -1 \end{pmatrix}$이고, 성분의 합은 $1$이지만 음의 성분이 있어 확률벡터가 아닙니다. 또 $y = \begin{pmatrix} 0 & 1 \end{pmatrix}^T$이면 $Ay = \begin{pmatrix} -1 & 1 \end{pmatrix}^T$의 첫째 성분 $-1$은 $y$의 성분의 최솟값 $0$보다 작습니다. (3)과 (5)에는 행의 합이 $1$이라는 것만으로는 모자라고 $P \ge O$가 필요합니다.
:::

:::counterexample[열의 합이 1 인 행렬]
$$
B = \begin{pmatrix} \tfrac{1}{2} & 1 \\ \tfrac{1}{2} & 0 \end{pmatrix}
$$
는 성분이 $0$ 이상이고 각 열의 합이 $1$이지만 첫째 행의 합이 $\tfrac{3}{2}$이어서 이 항목의 전이행렬이 아닙니다. 확률벡터 $u = \begin{pmatrix} 1 & 0 \end{pmatrix}$에 왼쪽에서 곱하면 $uB = \begin{pmatrix} \tfrac{1}{2} & 1 \end{pmatrix}$의 성분의 합이 $\tfrac{3}{2}$이므로 확률벡터가 아닙니다. $u$가 $i$번째 성분만 $1$이고 나머지가 $0$인 확률벡터이면 $uB$는 $B$의 $i$번째 행을 $1 \times 2$ 행렬로 적은 것이므로, 모든 확률벡터 $u$에서 $uB$가 확률벡터이려면 모든 행의 합이 $1$이어야 합니다. 그 전치 $B^T$는 행의 합이 $1$이므로 이 항목의 전이행렬입니다.
:::

## 확인 질문

:::check[성분에 0 이 있는 전이행렬의 제곱은 성분이 모두 양수일 수 있는가?]
있습니다. $P = \begin{pmatrix} 0 & 1 \\ \tfrac{1}{2} & \tfrac{1}{2} \end{pmatrix}$은 $(1, 1)$ 성분이 $0$인 전이행렬이고, 성분마다 곱하면 $P^2 = \begin{pmatrix} \tfrac{1}{2} & \tfrac{1}{2} \\ \tfrac{1}{4} & \tfrac{3}{4} \end{pmatrix} > O$입니다. 반대로 $P = I_2$이면 모든 $k \ge 0$에서 $P^k = I_2$이므로 어느 거듭제곱도 $> O$가 아닙니다.
:::

:::check[두 전이행렬의 평균도 전이행렬인가?]
그렇습니다. $P$, $P'$이 $r \times r$ 전이행렬이고 $0 \le t \le 1$이면 $tP + (1 - t)P'$의 성분 $t p_{i,j} + (1 - t) p'_{i,j}$는 $t \ge 0$, $1 - t \ge 0$이므로 순서의 성질 (4)의 (iv)와 (2)의 (iii)에 의해 $0$ 이상이고, 행렬의 곱의 성질의 (2), (3)에 의해 $(tP + (1 - t)P')c_r = tc_r + (1 - t)c_r = c_r$입니다. (1)의 (i)에 의해 전이행렬입니다. $t$가 $0$과 $1$ 사이에 있지 않으면 그렇지 않을 수 있습니다. $P = I_2$, $P' = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$, $t = 2$이면 $tP + (1 - t)P' = \begin{pmatrix} 2 & -1 \\ -1 & 2 \end{pmatrix}$이고, 행의 합은 $1$이지만 성분 $-1$이 있어 전이행렬이 아닙니다.
:::
