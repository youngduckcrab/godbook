---
title: 에르고딕 연쇄와 정칙 연쇄
title_en: Ergodic Chains and Regular Chains
aliases: [에르고딕 연쇄, 정칙 연쇄, ergodic chain, regular chain, irreducible chain, regular Markov chain]
kind: definition
field: probability
msc: ["60J10", "15B51"]
level: undergrad
summary: 모든 상태에서 모든 상태로 갈 수 있는 전이행렬을 에르고딕 연쇄, 어떤 자연수 q 에서 q제곱의 성분이 모두 양수인 전이행렬을 정칙 연쇄라 정의하고, 정칙 연쇄는 에르고딕 연쇄라는 것, q제곱의 성분이 모두 양수이면 q 이상의 모든 거듭제곱도 그렇다는 것, 상태가 하나인 전이행렬은 둘 다라는 것, 상태가 둘 이상이고 대각성분이 1 인 상태가 있으면 둘 다 아니라는 것을 증명한다.
requires: [examples-of-transition-matrices, finite-sum-of-vectors, sum-over-a-finite-set, real-number-arithmetic, order-properties-of-reals, mathematical-induction, matrix, matrix-product, power-of-linear-map, stochastic-matrix, matrix-power-as-path-sum, accessible-states]
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 11.3절 Ergodic Markov Chains, Definition 11.4 와 Definition 11.5 와 그 뒤 문단, Example 11.16, Example 11.17 (p.433), 소절 Regular Markov Chains 첫 두 문단 (p.434); 11.3절 연습문제 1, 3 (p.442), 7 (p.443), 18 (p.444), 26, 27 (p.445)
    checked: original
    note: "출처의 Definition 11.4(p.433)는 'possible to go from every state to every state (not necessarily in one move)' 인 연쇄를 ergodic chain 이라 하고 바로 뒤에서 많은 책이 irreducible 이라 부른다고 적는다. Definition 11.5(p.433)는 'some power of the transition matrix has only positive elements' 인 연쇄를 regular chain 이라 한다. 이 항목은 연쇄를 따로 두지 않고 전이행렬에 대한 말로 정의했고, '갈 수 있다' 는 갈 수 있는 상태 항목의 정의를 쓴다. 출처의 'some power' 는 지수의 범위를 적지 않는다. 이 항목은 지수 q 를 자연수로 두었다(P⁰ 은 단위행렬이라 상태가 둘 이상이면 성분에 0 이 있으므로 어느 쪽이든 같은 정의가 된다. 확인 질문 'q = 0 을 허락하면 정의가 달라지는가?' ). (1)은 Definition 11.5 뒤 문단(p.433)의 'It is clear from this definition that every regular chain is ergodic' 을 증명한 것이다. (2)는 출처가 명제로 적지 않는다(11.3절 본문과 연습문제 1–33 을 처음부터 읽었고, 책 전체에서 검색어 'higher power', 'larger power', 'all (higher|larger|subsequent) powers', 'every power', 'thereafter' 는 0건이다). 출처 11.4절 연습문제 5(p.451)의 'the difference M_n − m_n can never increase' 는 다른 사실이다. (4)는 소절 Regular Markov Chains 둘째 문단(p.434)의 'An example of a nonregular Markov chain is an absorbing chain' 과 그 2 × 2 예('all powers of P will have a 0 in the upper right-hand corner')를, 대각성분이 1 인 상태가 있는 모든 전이행렬로 넓혀 증명한 것이다. 출처의 그 문장은 상태가 하나인 경우를 따로 말하지 않는다. (3)에 의해 상태가 하나이면 (4)의 결론이 거짓이 된다. 출처 연습문제 3(p.442)은 일반 2 × 2 전이행렬이 언제 에르고딕이지만 정칙이 아닌지, 언제 정칙인지를 묻고, 연습문제 18(p.444)은 정칙인지를 판정하는 데 필요한 지수의 상한을 묻는다. 반례 '한 방향으로 도는 세 상태' 는 출처 Example 11.16(p.433)의 2 × 2 행렬과 같은 발상(거듭제곱이 치환행렬을 돌아 0 이 늘 남는다)을 상태 셋으로 한 것이고, 연습문제 1(p.442)의 (d) 가 그 2 × 2 행렬이다. 예시 '머무는 몫을 더한 세 상태' 의 행렬은 (1/3)I + (2/3)C 이고(C 는 그 반례의 행렬), 대각성분이 양수인 에르고딕 연쇄가 정칙 연쇄라는 출처 연습문제 26(p.445)과 (1/2)(I + P) 를 쓰는 연습문제 27(p.445)과 같은 발상이다. 확인 질문 '정칙 연쇄인 오즈의 날씨 행렬 P 는 성분이 모두 양수인가?' 는 소절 Regular Markov Chains 첫 문단(p.434)의 'The transition matrix of the Land of Oz example of Section 11.1 has p_NN = 0 but the second power P² has no zeros, so this is a regular Markov chain' 과 같은 대상, 같은 결론이다. 확인 질문 'P 의 2행이 (0, 1) 인 2 × 2 전이행렬은 에르고딕 연쇄일 수 있는가?' 는 소절 Regular Markov Chains 둘째 문단(p.434)의 흡수 연쇄의 예(1행 (1, 0), 2행 (1/2, 1/2))와 11.3절 연습문제 7(p.443)이 a = 0, b = 1/2 인 2 × 2 행렬(같은 행렬)이 에르고딕이 아님을 보이게 하는 것과 같은 발상이다(그 행렬에서는 대각성분이 1 인 상태가 첫째 상태이다)."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 수축 보조정리의 (3)(r ≥ 2 에서 1 − 2d ≥ 0)과 note 의 출처 주장(Grinstead 11.4절 연습문제 5)을 표본 확인했다."
added: 2026-12-03
---

:::statement
전이행렬, 상태, 성분별 순서 $A > O$는 [[stochastic-matrix|확률벡터와 전이행렬]]의 것이고, 거듭제곱 $P^n$($n$은 $0$ 이상인 정수)은 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 행렬의 거듭제곱이다. "$i$에서 $j$로 갈 수 있다"는 [[accessible-states|갈 수 있는 상태]]의 것이다. 아래에서 $r$은 자연수이고 $P$는 $r \times r$ 전이행렬이다.

**에르고딕 연쇄.** 모든 상태 $i$, $j$에서 $i$에서 $j$로 갈 수 있을 때 $P$를 **에르고딕 연쇄**(ergodic chain)의 전이행렬이라 하고, 줄여서 $P$가 에르고딕 연쇄라고 한다.

**정칙 연쇄.** 어떤 자연수 $q$에서 $P^q > O$일 때, 곧 $P^q$의 모든 성분이 양수일 때 $P$를 **정칙 연쇄**(regular chain)의 전이행렬이라 하고, 줄여서 $P$가 정칙 연쇄라고 한다. 이 이름은 늘 "정칙 연쇄"로 쓰고 낱말 하나로 "정칙"이라 하지 않는다.

다음이 성립한다.

1. (정칙 연쇄는 에르고딕 연쇄) $P$가 정칙 연쇄이면 $P$는 에르고딕 연쇄이다.
2. (지수를 키우기) 자연수 $q$에서 $P^q > O$이면 $n \ge q$인 모든 정수 $n$에서 $P^n > O$이다.
3. (상태가 하나) $r = 1$이면 $P = I_1$이고, $P$는 정칙 연쇄이며 에르고딕 연쇄이다.
4. (대각성분이 $1$인 상태) $r \ge 2$이고 $p_{a,a} = 1$인 상태 $a$가 있으면, $0$ 이상인 모든 정수 $n$과 $x \ne a$인 모든 상태 $x$에서 $(P^n)_{a,x} = 0$이다. 따라서 $P$는 에르고딕 연쇄가 아니고 정칙 연쇄도 아니다.
:::

:::english
Transition matrices, states and the entrywise order $A > O$ are as in the entry on probability vectors and transition matrices, and the power $P^n$ ($n$ a nonnegative integer) is the matrix power of the entry on powers of linear maps and matrices. "It is possible to go from $i$ to $j$" is as in the entry on accessible states. Below, $r$ is a natural number and $P$ is an $r \times r$ transition matrix.

**Ergodic chain.** If it is possible to go from $i$ to $j$ for all states $i$, $j$, then $P$ is called the transition matrix of an **ergodic chain**, and we say for short that $P$ is an ergodic chain.

**Regular chain.** If $P^q > O$ for some natural number $q$, that is, all entries of $P^q$ are positive, then $P$ is called the transition matrix of a **regular chain**, and we say for short that $P$ is a regular chain. This name is always written "정칙 연쇄" in full and never shortened to the single word "정칙".

The following hold.

1. (Regular chains are ergodic) If $P$ is a regular chain, then $P$ is an ergodic chain.
2. (Raising the exponent) If $P^q > O$ for a natural number $q$, then $P^n > O$ for every integer $n \ge q$.
3. (One state) If $r = 1$, then $P = I_1$, and $P$ is a regular chain and an ergodic chain.
4. (A state with diagonal entry $1$) If $r \ge 2$ and there is a state $a$ with $p_{a,a} = 1$, then $(P^n)_{a,x} = 0$ for every integer $n \ge 0$ and every state $x \ne a$. Hence $P$ is not an ergodic chain and not a regular chain.
:::

## 직관

전이행렬의 양수인 성분 $p_{i,j}$마다 "$i$에서 $j$로 가는 화살표"를 그려 봅시다. 에르고딕 연쇄는 화살표를 따라 어느 상태에서 어느 상태로든 닿을 수 있는 연쇄입니다. 닿는 데 걸리는 단계의 수는 출발점과 도착점에 따라 달라도 됩니다. 정칙 연쇄는 더 강한 요구를 합니다. 하나의 단계의 수 $q$를 정해 두면 어느 상태에서 출발해도 정확히 $q$단계 뒤에 모든 상태에 있을 수 있어야 합니다.

두 요구가 다른 것은 "정확히 몇 단계"인지에 박자가 있을 수 있기 때문입니다. 세 상태를 한 방향으로만 도는 연쇄에서는 모든 상태에 닿을 수 있지만, $3$단계마다 출발점으로 돌아오므로 같은 단계의 수로 모든 상태에 있을 수는 없습니다(아래 반례). 한 번이라도 모든 성분이 양수가 되면 그 뒤로는 계속 그렇습니다((2)). 어느 상태에서 출발하든 한 단계 뒤에는 어딘가에 있고, 그곳에서 $q$단계 뒤에는 모든 상태에 있을 수 있기 때문입니다.

대각성분이 $1$인 상태는 들어가면 나오지 못하는 상태입니다. 상태가 둘 이상이면 그 상태에서 다른 상태로 갈 수 없으므로 에르고딕 연쇄가 될 수 없습니다((4)). 상태가 하나뿐이면 갈 다른 상태가 없으므로 이 걸림돌이 사라지고, $I_1$은 정칙 연쇄입니다((3)).

## 성질의 증명

:::proof
실수의 순서는 [[order-properties-of-reals|실수의 순서의 성질]]의 번호로, 행렬의 같음과 곱의 성분은 [[matrix|행렬]]의 (2)와 [[matrix-product|행렬의 곱]]의 (2)로 인용한다. [[stochastic-matrix|확률벡터와 전이행렬]]의 (1)의 (i)에 의해 $P \ge O$이다.

**(1)의 증명.** $P^q > O$인 자연수 $q$를 잡는다. 모든 상태 $i$, $j$에서 $(P^q)_{i,j} > 0$이므로 [[accessible-states|갈 수 있는 상태]]의 정의($n = q$)에 의해 $i$에서 $j$로 갈 수 있다.

**(2)의 증명.** $n \ge q$인 정수 $n$과 상태 $i$, $k$를 잡고 $m = n - q$로 두면 $m$은 $0$ 이상인 정수이다. 확률벡터와 전이행렬의 (2)에 의해 $P^m$은 전이행렬이므로, 갈 수 있는 상태의 (4)를 전이행렬 $P^m$에 쓰면 $(P^m)_{i,j} > 0$인 상태 $j$가 있다. $P^q > O$이므로 $(P^q)_{j,k} > 0$이다. [[matrix-power-as-path-sum|행렬의 거듭제곱과 경로의 합]]의 (4)의 (iii)을 $A = P \ge O$와 지수 $m$, $q$에 쓰면
$$
(P^{m+q})_{i,k} \ge (P^m)_{i,j} \, (P^q)_{j,k}
$$
이다. 오른쪽은 양수끼리의 곱이므로 순서의 성질 (4)의 (i)과 [[real-number-arithmetic|실수의 계산 법칙]]의 (K9)에 의해 $0 = 0 \cdot (P^q)_{j,k} < (P^m)_{i,j} (P^q)_{j,k}$이고, 순서의 성질 (1)의 (v)에 의해 $(P^n)_{i,k} = (P^{m+q})_{i,k} > 0$이다. 이것이 모든 $i$, $k$에서 성립하므로 $P^n > O$이다.

**(3)의 증명.** 확률벡터와 전이행렬의 (6)에 의해 $P = I_1$이다. [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 (5)의 (ii)에 의해 $P^1 = P = I_1$이고, $I_1$의 하나뿐인 성분 $1$은 양수이므로(순서의 성질 (5)의 (ii)) $P^1 > O$이다. 따라서 $q = 1$로 $P$는 정칙 연쇄이고, (1)에 의해 에르고딕 연쇄이다.

**(4)의 증명.** 먼저 $x \ne a$이면 $p_{a,x} = 0$임을 보인다. 실수의 열의 합은 [[sum-over-a-finite-set|유한집합 위의 합]]의 (2)의 (ii)에 의해 $\{1, \dots, r\}$ 위의 합과 같다. $A = \{1, \dots, r\}$, $E = \{a\}$, $f(y) = p_{a,y}$로 두면 그 (5)의 (ii)와 (1)의 (iii)에 의해
$$
1 = \sum_{y \in A} f(y) = p_{a,a} + \sum_{y \in A - E} f(y)
$$
이고 $p_{a,a} = 1$이므로 $\sum_{y \in A - E} f(y) = 0$이다. $x \in A - E$이면 $A - E$의 모든 원소에서 $f \ge 0$이므로 그 (5)의 (iii)을 $A - E$와 $\{x\}$에 쓰면 $p_{a,x} \le \sum_{y \in A - E} f(y) = 0$이고, $p_{a,x} \ge 0$과 순서의 성질 (1)의 (ii)에 의해 $p_{a,x} = 0$이다.

다음으로 $0$ 이상인 정수 $n$에 대한 [[mathematical-induction|수학적 귀납법]]으로 "$(P^n)_{a,a} = 1$이고 $x \ne a$인 모든 $x$에서 $(P^n)_{a,x} = 0$"을 보인다. $n = 0$이면 $P^0 = I_r$이므로 성립한다. $n$에서 성립하면, 거듭제곱의 정의 $P^{n+1} = P^n P$와 곱의 성분에 의해 모든 상태 $x$에서 $(P^{n+1})_{a,x}$는 $k$번째 항이 $(P^n)_{a,k} \, p_{k,x}$인 길이 $r$인 열의 합이다. $k \ne a$인 항은 $0 \cdot p_{k,x} = 0$이므로 [[finite-sum-of-vectors|벡터의 유한 합]]의 (H7)에 의해 그 합은 $a$번째 항 $1 \cdot p_{a,x} = p_{a,x}$이다. 앞 문단에 의해 이것은 $x = a$이면 $1$, $x \ne a$이면 $0$이다.

$r \ge 2$이므로 $a$와 다른 상태 $x$가 있다($a \ne 1$이면 $x = 1$, $a = 1$이면 $x = 2$). 모든 $n$에서 $(P^n)_{a,x} = 0$이므로 $a$에서 $x$로 갈 수 없고, $P$는 에르고딕 연쇄가 아니다. $P$가 정칙 연쇄라면 (1)에 의해 에르고딕 연쇄여야 하므로 $P$는 정칙 연쇄도 아니다.
:::

## 예시와 반례

:::example[머무는 몫을 더한 세 상태]
$$
P = \begin{pmatrix} \tfrac{1}{3} & \tfrac{2}{3} & 0 \\ 0 & \tfrac{1}{3} & \tfrac{2}{3} \\ \tfrac{2}{3} & 0 & \tfrac{1}{3} \end{pmatrix}
$$
은 성분이 $0$ 이상이고 각 행의 합이 $1$이므로 전이행렬입니다. 곱의 공식으로 계산하면
$$
P^2 = \begin{pmatrix} \tfrac{1}{9} & \tfrac{4}{9} & \tfrac{4}{9} \\ \tfrac{4}{9} & \tfrac{1}{9} & \tfrac{4}{9} \\ \tfrac{4}{9} & \tfrac{4}{9} & \tfrac{1}{9} \end{pmatrix}
$$
입니다. 예를 들어 $(P^2)_{1,3} = \tfrac{1}{3} \cdot 0 + \tfrac{2}{3} \cdot \tfrac{2}{3} + 0 \cdot \tfrac{1}{3} = \tfrac{4}{9}$입니다. $P^2 > O$이므로 $q = 2$로 $P$는 정칙 연쇄이고, (2)에 의해 $n \ge 2$인 모든 $n$에서 $P^n > O$입니다. $P$ 자신은 $0$인 성분이 있으므로 $q = 1$로는 정칙 연쇄임을 보일 수 없습니다.
:::

:::counterexample[한 방향으로 도는 세 상태]
$$
C = \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 1 & 0 & 0 \end{pmatrix}
$$
은 전이행렬이고 에르고딕 연쇄이지만 정칙 연쇄가 아닙니다. $c_{1,2}$, $c_{2,3}$, $c_{3,1}$이 양수이므로 [[accessible-states|갈 수 있는 상태]]의 정의($n = 1$)에 의해 $1$에서 $2$로, $2$에서 $3$으로, $3$에서 $1$로 갈 수 있고, 그 (2)를 이어 쓰면 모든 상태에서 모든 상태로 갈 수 있습니다(같은 상태끼리는 그 (1)). 곱의 공식으로 $C^3 = I_3$입니다. 어떤 자연수 $q$에서 $C^q > O$라 하면, $3q \ge q$이므로 (2)에 의해 $C^{3q} > O$이어야 합니다. 그런데 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 (5)의 (ii)와 (iv)에 의해 $C^{3q} = (C^3)^q = (I_3)^q = I_3$이고, $I_3$의 $(1, 2)$ 성분은 $0$입니다. 따라서 $C^q > O$인 자연수 $q$는 없습니다.
:::

## 확인 질문

:::check[정칙 연쇄인 오즈의 날씨 행렬 P 는 성분이 모두 양수인가?]
아닙니다. [[examples-of-transition-matrices|전이행렬의 예]]의 (1)의 오즈의 날씨 행렬 $P$는 $p_{2,2} = 0$이지만 $P^2 > O$이므로 $q = 2$로 정칙 연쇄입니다. (2)는 지수를 키우는 쪽만 말하고, $P^q > O$에서 $P^{q-1} > O$가 나오지는 않습니다.
:::

:::check[q = 0 을 허락하면 정의가 달라지는가?]
$P^0 = I_r$입니다. $r \ge 2$이면 $I_r$의 $(1, 2)$ 성분이 $0$이므로 $P^0 > O$가 아니고, 정의에 $q = 0$을 더해도 정칙 연쇄인 행렬은 그대로입니다. $r = 1$이면 $P^0 = I_1 > O$이지만 (3)에 의해 $P = I_1$은 $q = 1$로도 정칙 연쇄이므로 역시 달라지지 않습니다.
:::

:::check[P 의 2행이 (0, 1) 인 2 × 2 전이행렬은 에르고딕 연쇄일 수 있는가?]
될 수 없습니다. $p_{2,2} = 1$이고 $r = 2$이므로 (4)에 의해 모든 $n$에서 $(P^n)_{2,1} = 0$이고, $2$에서 $1$로 갈 수 없습니다. 1행이 무엇이든 그렇습니다. 예를 들어 1행이 $\begin{pmatrix} \tfrac{1}{3} & \tfrac{2}{3} \end{pmatrix}$이면 $1$에서 $2$로는 갈 수 있지만 거꾸로는 갈 수 없습니다.
:::
