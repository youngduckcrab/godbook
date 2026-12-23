---
title: 섀플리 값의 공리
title_en: Axioms for the Shapley Value
aliases: [섀플리 값의 유일성, 섀플리의 정리, 만장일치 게임, 효율성 공리, 가법성 공리, uniqueness of the Shapley value, unanimity game, efficiency, symmetry, null player, additivity]
kind: theorem
proof: full
field: game-theory
msc: ["91A12"]
level: undergrad
summary: 협조 게임마다 벡터를 하나씩 정하는 함수에 네 조건을 둔다. 성분의 합이 전체의 값이라는 것, 어느 모임에나 같은 값을 더하는 두 사람의 성분이 같다는 것, 값을 바꾸지 않는 사람의 성분이 0이라는 것, 게임의 합이 벡터의 합으로 간다는 것이다. 네 조건을 모두 만족하는 함수는 섀플리 값 하나뿐임을 만장일치 게임으로 증명한다.
requires: [coalitional-game-core, convex-coalitional-game, shapley-value, sum-over-a-finite-set, function, real-function-space, subspace, basis, dimension, prime-power-divisors, finite-set, number-of-elements-is-unique, subset-of-finite-set, number-of-functions, strong-induction, mathematical-induction, set-operations, disjoint-union-count]
sources:
  - ref: knight-game-theory-course
    loc: "Chapter 16 - Cooperative games, Definition of efficiency – Definition of additivity, Content/Chapter_16_Cooperative_games.md:138–178"
    checked: original
    note: "네 성질 efficiency(138–146), null player(148–156), symmetry(158–166), additivity(168–176)가 차례로 이 항목의 (E), (Z), (S), (A)이다. 출처는 네 성질을 게임마다 정한 payoff vector 의 성질로 적고, 네 성질을 만족하는 벡터가 하나뿐이라는 것을 'We will not prove in this course' 라며 증명하지 않는다(178). 이 항목은 게임에 벡터를 대응시키는 함수의 조건으로 적고 증명한다."
  - ref: knight-game-theory-course
    loc: "Homework 5, 문제 4, Homework/Homework_5.md:89–96; Homework/Solution_5.md:153–210"
    checked: original
    note: "섀플리 값이 네 성질을 만족한다는 것, 곧 (1)의 증명이 있다. 대칭은 두 사람의 자리를 맞바꾼 치환을 짝지어 보인다. 네 성질을 만족하는 벡터가 섀플리 값뿐이라는 것은 사실이지만 이 풀이가 증명하는 것은 아니라고 끝에 적는다(210)."
  - ref: knight-game-theory-class-site
    loc: "Cooperative Games, Question 3, Question 4, src/topics/cooperative-games.md:65–108; src/solutions/cooperative-games.md:133–236; Marking exercise 2, src/topics/cooperative-games.md:148–161; src/solutions/cooperative-games.md:261–276"
    checked: original
    note: "'unanimity game' u_T 의 정의가 이 항목의 만장일치 게임과 같고, 그 섀플리 값을 null player, symmetry, efficiency 로 구하는 것(188–200)이 (3)의 증명에서 만장일치 게임을 다루는 방법이다. 모든 게임이 만장일치 게임의 결합이라는 (2)의 (i)은 증명 없이 적혀 있다(233–236). 2u_{1,2} + 3u_{1,2,3} 의 섀플리 값을 (2, 2, 1) 로 구하는 문제는 예시 '세 사람 게임을 만장일치 게임으로 펼치기' 와 같은 방법을 쓴다. 예시 '세 사람 다수결을 만장일치 게임으로 펼치기' 의 게임과 그 섀플리 값은 Question 3(b)에 있고, 출처는 대칭과 효율성으로 구한다. Marking exercise 2 는 혼자일 때의 값이 0 이라는 것만으로는 null player 가 아니라고 짚고, 반례 '혼자일 때의 값만 같은 두 사람' 이 대칭에 대해 같은 발상이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$N$은 자연수이고 $I = \{1, \dots, N\}$이다. $I$ 위의 [[coalitional-game-core|협조 게임]] 전체의 집합을 $\mathcal{G}_N$으로 쓴다. 곧
$$
\begin{aligned}
\mathcal{G}_N = \{&w : \mathscr{P}(I) \to \mathbb{R} \\
&: w(\emptyset) = 0\}
\end{aligned}
$$
이다. $w, w' \in \mathcal{G}_N$이고 $\lambda$가 실수이면 모임 $T$에서의 값이 $w(T) + w'(T)$인 $w + w'$과 $\lambda w(T)$인 $\lambda w$도 $\mathcal{G}_N$의 원소이다. 섀플리 값 $\operatorname{Shv}(w)$는 [[shapley-value|섀플리 값]]의 것이고, 한계 기여 벡터 $m^{\pi, w}$는 [[convex-coalitional-game|볼록한 협조 게임]]의 것이다. 합은 [[sum-over-a-finite-set|유한집합 위의 합]]이고, $0$ 이상인 정수 $k$에 대한 $(-1)^k$은 [[prime-power-divisors|정수의 거듭제곱]]이다.

**네 조건.** 함수 $\psi : \mathcal{G}_N \to \mathbb{R}^N$의 $w$에서의 값의 $i$번째 성분을 $\psi_i(w)$로 쓴다. $\psi$에 대한 네 조건을 다음과 같이 정한다.

- (E) (합) 모든 $w \in \mathcal{G}_N$에서 $\sum_{i \in I} \psi_i(w) = w(I)$이다.
- (S) (대칭) $w \in \mathcal{G}_N$이고 $i, j \in I$, $i \ne j$이며 모든 $T \subseteq I - \{i, j\}$에서 $w(T \cup \{i\}) = w(T \cup \{j\})$이면, $\psi_i(w) = \psi_j(w)$이다.
- (Z) (값을 바꾸지 않는 사람) $w \in \mathcal{G}_N$이고 $i \in I$이며 모든 $T \subseteq I$에서 $w(T \cup \{i\}) = w(T)$이면, $\psi_i(w) = 0$이다.
- (A) (가법) 모든 $w, w' \in \mathcal{G}_N$에서 $\psi(w + w') = \psi(w) + \psi(w')$이다.

**만장일치 게임.** 공집합이 아닌 모임 $T$에 대하여, 모임 $R$에서의 값이 $T \subseteq R$이면 $1$, 아니면 $0$인 $\mathbf{u}_T \in \mathcal{G}_N$을 $T$의 **만장일치 게임**(unanimity game)이라 한다. $T \ne \emptyset$이므로 $\mathbf{u}_T(\emptyset) = 0$이다.

다음이 성립한다.

1. (섀플리 값은 네 조건을 만족한다) $w$를 $\operatorname{Shv}(w)$로 보내는 함수 $\mathcal{G}_N \to \mathbb{R}^N$은 (E), (S), (Z), (A)를 모두 만족한다.
2. (만장일치 게임으로 펼치기) $w \in \mathcal{G}_N$이라 하자.
   - (i) 공집합이 아닌 모임 $T$마다 실수 $c_T$를 하나씩 정해
     $$
     w = \sum_{T \ne \emptyset} c_T\, \mathbf{u}_T
     $$
     가 되게, 곧 모든 모임 $R$에서 $w(R) = \sum_{T \ne \emptyset} c_T\, \mathbf{u}_T(R)$가 되게 하는 방법이 있고 하나뿐이다. 합은 공집합이 아닌 모임 전체 위의 합이다. 그 수는
     $$
     c_T = \sum_{R \subseteq T} (-1)^{|T| - |R|}\, w(R)
     $$
     이다.
   - (ii) (i)의 $c_T$로 쓰면 모든 $i \in I$에서
     $$
     \operatorname{Shv}_i(w) = \sum_{T \ni i} \frac{c_T}{|T|}
     $$
     이다. 합은 $i \in T$인 모임 $T$ 전체 위의 합이다.
   - (iii) $\mathcal{G}_N$은 [[real-function-space|벡터공간]] $\mathbb{R}^{\mathscr{P}(I)}$의 [[subspace|부분공간]]이고, 차원은 $2^N - 1$이다.
3. (섀플리의 정리) $\psi : \mathcal{G}_N \to \mathbb{R}^N$이 (E), (S), (Z), (A)를 모두 만족하면, 모든 $w \in \mathcal{G}_N$에서 $\psi(w) = \operatorname{Shv}(w)$이다.
4. (조건을 하나 뺀 예)
   - (i) 모든 $w$를 영벡터로 보내는 함수는 (S), (Z), (A)를 만족하고 (E)를 만족하지 않는다.
   - (ii) $N \ge 2$이고 $\pi \in S_N$이면, $w$를 한계 기여 벡터 $m^{\pi, w}$로 보내는 함수는 (E), (Z), (A)를 만족하고 (S)를 만족하지 않는다.
   - (iii) $N \ge 2$이면, $w$를 모든 성분이 $\frac{1}{N}w(I)$인 벡터로 보내는 함수는 (E), (S), (A)를 만족하고 (Z)를 만족하지 않는다.
:::

:::english
Let $N$ be a natural number and $I = \{1, \dots, N\}$. We write $\mathcal{G}_N$ for the set of all coalitional games on $I$, that is,
$$
\begin{aligned}
\mathcal{G}_N = \{&w : \mathscr{P}(I) \to \mathbb{R} \\
&: w(\emptyset) = 0\}.
\end{aligned}
$$
If $w, w' \in \mathcal{G}_N$ and $\lambda$ is a real number, then $w + w'$, with worths $w(T) + w'(T)$, and $\lambda w$, with worths $\lambda w(T)$, are also elements of $\mathcal{G}_N$. The Shapley value $\operatorname{Shv}(w)$ is that of the entry on the Shapley value, and the marginal vector $m^{\pi, w}$ is that of the entry on convex coalitional games. Sums are sums over finite sets, and $(-1)^k$ for an integer $k \ge 0$ is a power of an integer.

**Four conditions.** For a function $\psi : \mathcal{G}_N \to \mathbb{R}^N$ we write $\psi_i(w)$ for the $i$-th coordinate of its value at $w$. We consider the following four conditions on $\psi$.

- (E) (Total) $\sum_{i \in I} \psi_i(w) = w(I)$ for every $w \in \mathcal{G}_N$.
- (S) (Symmetry) If $w \in \mathcal{G}_N$, $i, j \in I$, $i \ne j$, and $w(T \cup \{i\}) = w(T \cup \{j\})$ for every $T \subseteq I - \{i, j\}$, then $\psi_i(w) = \psi_j(w)$.
- (Z) (Players who never change a worth) If $w \in \mathcal{G}_N$, $i \in I$, and $w(T \cup \{i\}) = w(T)$ for every $T \subseteq I$, then $\psi_i(w) = 0$.
- (A) (Additivity) $\psi(w + w') = \psi(w) + \psi(w')$ for all $w, w' \in \mathcal{G}_N$.

**Unanimity games.** For a nonempty coalition $T$, the element $\mathbf{u}_T \in \mathcal{G}_N$ whose value at a coalition $R$ is $1$ if $T \subseteq R$ and $0$ otherwise is called the **unanimity game** of $T$. Since $T \ne \emptyset$, we have $\mathbf{u}_T(\emptyset) = 0$.

The following hold.

1. (The Shapley value satisfies the four conditions) The function $\mathcal{G}_N \to \mathbb{R}^N$ sending $w$ to $\operatorname{Shv}(w)$ satisfies all of (E), (S), (Z), (A).
2. (Expansion in unanimity games) Let $w \in \mathcal{G}_N$.
   - (i) There is exactly one way to choose a real number $c_T$ for each nonempty coalition $T$ so that
     $$
     w = \sum_{T \ne \emptyset} c_T\, \mathbf{u}_T ,
     $$
     that is, $w(R) = \sum_{T \ne \emptyset} c_T\, \mathbf{u}_T(R)$ for every coalition $R$. The sum is over all nonempty coalitions. These numbers are
     $$
     c_T = \sum_{R \subseteq T} (-1)^{|T| - |R|}\, w(R).
     $$
   - (ii) With the $c_T$ of (i), for every $i \in I$
     $$
     \operatorname{Shv}_i(w) = \sum_{T \ni i} \frac{c_T}{|T|}.
     $$
     The sum is over all coalitions $T$ with $i \in T$.
   - (iii) $\mathcal{G}_N$ is a subspace of the vector space $\mathbb{R}^{\mathscr{P}(I)}$, and its dimension is $2^N - 1$.
3. (Shapley's theorem) If $\psi : \mathcal{G}_N \to \mathbb{R}^N$ satisfies all of (E), (S), (Z), (A), then $\psi(w) = \operatorname{Shv}(w)$ for every $w \in \mathcal{G}_N$.
4. (Examples with one condition left out)
   - (i) The function sending every $w$ to the zero vector satisfies (S), (Z), (A) and does not satisfy (E).
   - (ii) If $N \ge 2$ and $\pi \in S_N$, then the function sending $w$ to the marginal vector $m^{\pi, w}$ satisfies (E), (Z), (A) and does not satisfy (S).
   - (iii) If $N \ge 2$, then the function sending $w$ to the vector all of whose coordinates are $\frac{1}{N}w(I)$ satisfies (E), (S), (A) and does not satisfy (Z).
:::

## 직관

네 조건은 게임 하나에 대한 것이 아니라, 게임마다 벡터를 하나씩 정해 주는 규칙 $\psi$에 대한 것입니다. (E), (S), (Z)는 게임 하나 안에서 무엇을 지켜야 하는지를 말하고, (A)만이 서로 다른 게임에서의 값을 이어 줍니다. 이 조건들이 바람직한지는 이 정리의 물음이 아닙니다. 정리는 네 조건을 모두 받아들이면 규칙이 하나로 정해진다고 말할 뿐입니다.

만장일치 게임 $\mathbf{u}_T$에서는 $T$의 사람이 모두 모여야 값이 $1$이고, 다른 사람은 있으나 없으나 같습니다. 그래서 (E), (S), (Z)만으로 답이 정해집니다. $T$ 밖의 사람은 (Z)로 $0$, $T$ 안의 사람끼리는 (S)로 같고, 합이 (E)로 정해져 있으므로 $T$의 사람이 똑같이 나눕니다. 게임에 수 $\lambda$를 곱한 $\lambda\mathbf{u}_T$에서도 같습니다.

(2)는 모든 게임이 이런 간단한 게임들의 합이라는 것입니다. $c_T$는 "$T$가 다 모였을 때 비로소 생기는 몫"이라고 읽을 수 있습니다. 모임 $R$의 값은 $R$ 안에 든 모임들의 몫을 모두 더한 것입니다. 그러면 (A)가 조각마다의 답을 더해 전체의 답을 줍니다. (2)의 (ii)는 그 결과로, 조각 $c_T$를 $T$의 사람들이 똑같이 나눈 것입니다.

실수배에 관한 조건 $\psi(\lambda w) = \lambda\psi(w)$는 네 조건에 들어 있지 않습니다. 증명에서도 쓰지 않고 $c_T\mathbf{u}_T$를 한 덩어리로 다룹니다. 네 조건을 만족하는 함수가 섀플리 값뿐이라는 것을 알고 나면 실수배도 지킨다는 것이 따라 나옵니다.

## 증명

:::idea
(1)은 [[shapley-value|섀플리 값]] 항목의 식에서 읽는다. (2)의 식은 $T$에서 원소 하나를 넣고 빼는 짝짓기로 확인한다. (3)은 $\lambda\mathbf{u}_T$에서 (E), (S), (Z)로 값을 정한 뒤 (2)와 (A)로 모든 게임에 옮긴다.
:::

:::hint
$K$가 공집합이 아닌 유한집합이면 $\sum_{J \subseteq K} (-1)^{|J|}$는 얼마입니까? $K$의 원소 하나를 정하고, 그것이 든 $J$와 들지 않은 $J$를 짝지어 보세요.
:::

:::hint
$i, j \in T$이고 $i \ne j$이면, $R \subseteq I - \{i, j\}$에서 $\mathbf{u}_T(R \cup \{i\})$와 $\mathbf{u}_T(R \cup \{j\})$는 얼마입니까?
:::

:::hint
(3)에서 $\psi(\lambda \mathbf{u}_T)$를 $\lambda\psi(\mathbf{u}_T)$로 바꾸려 하지 말고, $\lambda\mathbf{u}_T$라는 게임에 세 조건을 바로 쓰세요.
:::

:::proof
**보조 등식.** $K$가 유한집합이면 $\sum_{J \subseteq K} (-1)^{|J|}$는 $K = \emptyset$일 때 $1$, $K \ne \emptyset$일 때 $0$이다. $K = \emptyset$이면 항은 $(-1)^0 = 1$ 하나이다. $K \ne \emptyset$이면 $k \in K$를 하나 잡는다. $K$의 부분집합은 $k$가 들지 않은 것과 든 것으로 나뉘고, $J \subseteq K - \{k\}$를 $J \cup \{k\}$로 보내는 함수는 앞의 것 전체에서 뒤의 것 전체로의 전단사이다. $(-1)^{|J| + 1} = -(-1)^{|J|}$이므로 유한집합 위의 합의 (5)의 (i)과 (3)에 의해 두 부분의 합은 서로 지워진다.

**(1).** (E)와 (A)는 섀플리 값의 (2)와 ($\lambda = 1$로 쓴) (3)이다. (Z)의 가정이 성립하면 섀플리 값의 (1)의 (ii)의 항이 모두 $0$이므로 $\operatorname{Shv}_i(w) = 0$이다.

(S)의 가정이 성립한다고 하자. 섀플리 값의 (1)의 (ii)에서 $\operatorname{Shv}_i(w)$의 합을 $j \notin T$인 $T$와 $j \in T$인 $T$로 나누고, 뒤의 것을 $R = T - \{j\} \subseteq I - \{i, j\}$로 적으면
$$
\begin{aligned}
&\operatorname{Shv}_i(w) \\
&= \sum_{R \subseteq I - \{i, j\}} p_R \bigl(w(R \cup \{i\}) - w(R)\bigr) \\
&\ + \sum_{R \subseteq I - \{i, j\}} p_{R \cup \{j\}} \bigl(w(R \cup \{i, j\}) \\
&\qquad\qquad\qquad - w(R \cup \{j\})\bigr)
\end{aligned}
$$
이다. $p_T$는 섀플리 값의 (1)의 수이고 $|T|$에만 달려 있으므로 $p_{R \cup \{j\}} = p_{R \cup \{i\}}$이다. 가정에 의해 $w(R \cup \{i\}) = w(R \cup \{j\})$이므로, $i$와 $j$를 서로 바꾸어도 두 합의 항이 모두 그대로이다. 바꾼 식은 $\operatorname{Shv}_j(w)$이므로 $\operatorname{Shv}_i(w) = \operatorname{Shv}_j(w)$이다.

**(2).** *(i) 하나뿐이다.* $c_T$와 $c'_T$가 모두 $w$를 준다고 하고 $b_T = c_T - c'_T$라 하자. $\mathbf{u}_T(R)$는 $T \subseteq R$일 때만 $1$이므로, 모든 모임 $R$에서 공집합이 아닌 $T \subseteq R$ 전체에 걸친 $b_T$의 합은 $0$이다. $|R|$에 대한 [[strong-induction|강한 귀납법]]으로 공집합이 아닌 모든 $R$에서 $b_R = 0$임을 보인다. $R$보다 원소가 적은 공집합 아닌 모임에서 성립한다고 하자. $T \subseteq R$이고 $T \ne R$이면 [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $|T| < |R|$이므로 $b_T = 0$이다. 따라서 위의 합에는 $b_R$만 남고 $b_R = 0$이다. $|R| = 1$이면 남는 항이 처음부터 $b_R$뿐이다.

*(i) 적힌 식이 $w$를 준다.* 적힌 식으로 $\emptyset$을 포함한 모든 모임 $T$에서 $c_T$를 정하면 $c_\emptyset = w(\emptyset) = 0$이다. $R$를 모임이라 하자. $Q \subseteq T \subseteq R$인 쌍에 대한 합의 순서를 바꾸면
$$
\begin{aligned}
&\sum_{T \subseteq R} c_T \\
&= \sum_{T \subseteq R} \sum_{Q \subseteq T} (-1)^{|T| - |Q|}\, w(Q) \\
&= \sum_{Q \subseteq R} w(Q) \sum_{T : Q \subseteq T \subseteq R} (-1)^{|T| - |Q|}
\end{aligned}
$$
이다. $J \subseteq R - Q$를 $Q \cup J$로 보내는 함수는 $Q \subseteq T \subseteq R$인 $T$ 전체로의 전단사이고 $|Q \cup J| - |Q| = |J|$이다. 그래서 안쪽 합은 $\sum_{J \subseteq R - Q} (-1)^{|J|}$이고, 보조 등식에 의해 $Q = R$이면 $1$, 아니면 $0$이다. 따라서 $\sum_{T \subseteq R} c_T = w(R)$이다. $c_\emptyset = 0$이므로 왼쪽은 $\sum_{T \ne \emptyset} c_T\, \mathbf{u}_T(R)$이다.

*(iii)* $\mathcal{G}_N$은 값이 모두 $0$인 함수를 원소로 갖고 합과 실수배에 닫혀 있으므로 부분공간이다. 공집합이 아닌 모임을 $T_1, \dots, T_M$($M = 2^N - 1$)으로 늘어놓으면, (i)은 $\mathbf{u}_{T_1}, \dots, \mathbf{u}_{T_M}$이 $\mathcal{G}_N$의 [[basis|기저]]라는 말이다. 따라서 [[dimension|차원]]은 $M$이다.

**(3).** *$\lambda\mathbf{u}_T$에서의 값.* $T$가 공집합이 아닌 모임이고 $\lambda$가 실수이며, $\psi$가 (E), (S), (Z)를 만족한다고 하자. $i \in T$이면 $\psi_i(\lambda\mathbf{u}_T) = \frac{\lambda}{|T|}$이고 $i \notin T$이면 $\psi_i(\lambda\mathbf{u}_T) = 0$임을 보인다.

$i \notin T$이면 모든 모임 $R$에서 $T \subseteq R \cup \{i\}$인 것은 정확히 $T \subseteq R$일 때이므로 $\lambda\mathbf{u}_T(R \cup \{i\}) = \lambda\mathbf{u}_T(R)$이다. (Z)에 의해 $\psi_i(\lambda\mathbf{u}_T) = 0$이다. $i, j \in T$이고 $i \ne j$이면, $R \subseteq I - \{i, j\}$일 때 $R \cup \{i\}$에는 $j$가 없고 $R \cup \{j\}$에는 $i$가 없으므로 $\lambda\mathbf{u}_T$의 두 값은 모두 $0$이다. (S)에 의해 $\psi_i(\lambda\mathbf{u}_T) = \psi_j(\lambda\mathbf{u}_T)$이다. 그래서 $T$의 모든 사람의 성분이 같은 수 $q$이고, (E)에 의해 $|T|\,q = \lambda\mathbf{u}_T(I) = \lambda$이다.

*모든 게임에서의 값.* $\psi$가 (A)도 만족한다고 하고 $w \in \mathcal{G}_N$이라 하자. (2)의 (i)에 의해 $w$는 $c_{T_1}\mathbf{u}_{T_1}, \dots, c_{T_M}\mathbf{u}_{T_M}$의 합이고 $M \ge 1$이다. (A)를 더하는 게임의 개수에 대한 [[mathematical-induction|귀납법]]으로 되풀이하면 모든 $i$에서
$$
\begin{aligned}
\psi_i(w) &= \sum_{T \ne \emptyset} \psi_i(c_T\, \mathbf{u}_T) \\
&= \sum_{T \ni i} \frac{c_T}{|T|}
\end{aligned}
\qquad (*)
$$
이다. 오른쪽은 $\psi$에 따라 달라지지 않는다. (1)에 의해 섀플리 값도 네 조건을 만족하므로 $\operatorname{Shv}_i(w)$도 같은 수이다. 따라서 $\psi(w) = \operatorname{Shv}(w)$이다.

**(2)의 (ii).** (1)에 의해 $w$를 $\operatorname{Shv}(w)$로 보내는 함수에 $(*)$를 쓴 것이다. $(*)$의 증명은 (2)의 (ii)를 쓰지 않는다.

**(4).** (i) 영벡터의 성분은 모두 $0$이고 $0 + 0 = 0$이므로 (S), (Z), (A)를 만족한다. $w = \mathbf{u}_I$이면 $w(I) = 1$이므로 (E)는 깨진다.

(ii) (E)는 볼록한 협조 게임의 (3)이고, (A)는 한계 기여 벡터의 정의에서 바로 나온다. (Z)의 가정이 성립하면 $i$의 한계 기여가 모두 $0$이므로 $m^{\pi, w}_i = 0$이다. $w = \mathbf{u}_I$라 하자. $N \ge 2$이므로 $\pi(1) \ne \pi(N)$이다. 앞의 $k$명의 모임의 값은 $k = N$일 때만 $1$이므로 $\pi(N)$의 성분은 $1$이고 $\pi(1)$의 성분은 $0$이다. 그런데 $R \subseteq I - \{\pi(1), \pi(N)\}$이면 $\mathbf{u}_I(R \cup \{\pi(1)\}) = 0 = \mathbf{u}_I(R \cup \{\pi(N)\})$이므로 (S)가 깨진다.

(iii) (E), (S), (A)는 식에서 바로 보인다. $w = \mathbf{u}_{\{1\}}$이면 $w(I) = 1$이고 모든 $T$에서 $w(T \cup \{2\}) = w(T)$인데, 둘째 성분은 $\frac{1}{N} \ne 0$이므로 (Z)가 깨진다.
:::

## 예시와 반례

:::example[세 사람 게임을 만장일치 게임으로 펼치기]
$N = 3$이고 $w(\{1, 2\}) = 2$, $w(\{1, 3\}) = 1$, $w(\{2, 3\}) = 0$, $w(I) = 4$, 한 사람의 값이 $0$이라 합시다. $c_T$는 원소가 하나인 $T$에서 $0$, $c_{\{1, 2\}} = 2$, $c_{\{1, 3\}} = 1$, $c_{\{2, 3\}} = 0$이고
$$
c_I = 4 - (2 + 1 + 0) + 0 = 1
$$
입니다. (2)의 (ii)에 의해 사람 $1$의 섀플리 값은 $\frac{2}{2} + \frac{1}{2} + \frac{1}{3} = \frac{11}{6}$, 사람 $2$는 $\frac{2}{2} + 0 + \frac{1}{3} = \frac{4}{3}$, 사람 $3$은 $\frac{1}{2} + 0 + \frac{1}{3} = \frac{5}{6}$입니다. 합은 $4$입니다.
:::

:::example[세 사람 다수결을 만장일치 게임으로 펼치기]
$N = 3$이고 원소가 $2$개 이상인 모임의 값이 $1$, 나머지가 $0$이면, 원소가 둘인 $T$에서 $c_T = 1$이고 $c_I = 1 - 3 = -2$입니다. 계수가 음수일 수 있습니다. 섀플리 값의 성분은 모두 $\frac{1}{2} + \frac{1}{2} - \frac{2}{3} = \frac{1}{3}$입니다.
:::

:::counterexample[혼자일 때의 값만 같은 두 사람]
(S)의 가정은 $T = \emptyset$만이 아니라 모든 $T \subseteq I - \{i, j\}$를 봅니다. 첫 예시의 게임에서 $w(\{1\}) = w(\{2\}) = 0$이지만 $w(\{1, 3\}) = 1 \ne 0 = w(\{2, 3\})$이므로 사람 $1$과 $2$는 (S)의 가정을 만족하지 않습니다. 섀플리 값의 두 성분도 $\frac{11}{6}$과 $\frac{4}{3}$로 다릅니다.
:::

:::counterexample[사람이 하나일 때 빼도 되는 조건]
(4)의 (ii)와 (iii)에서 $N \ge 2$를 빼면 거짓입니다. $N = 1$이면 (E)가 $\psi_1(w) = w(I)$를 주므로 (E)만 만족해도 $\psi$는 섀플리 값이고, 나머지 세 조건도 만족합니다.
:::

## 확인 질문

:::check[(3)의 증명에서 (S)와 (Z)를 모든 게임이 아니라 어떤 게임에만 씁니까?]
$\lambda\mathbf{u}_T$ 꼴의 게임에만 씁니다. 그래서 $\psi$가 (E), (A)를 만족하고, (S)와 (Z)의 조건을 이 꼴의 게임에서만 만족해도 결론은 같습니다. 그러면 $\psi$는 섀플리 값이므로 (1)에 의해 모든 게임에서 (S)와 (Z)를 만족하게 됩니다.
:::

:::check[$w$를 모든 성분이 $\frac{1}{N}w(I)$인 벡터로 보내는 함수와 섀플리 값은 어떤 만장일치 게임에서 같은 값을 줍니까?]
$\mathbf{u}_I$에서만 같습니다. $\mathbf{u}_T(I) = 1$이므로 앞의 함수는 언제나 모든 성분이 $\frac{1}{N}$인 벡터를 줍니다. 섀플리 값은 $T$의 사람에게 $\frac{1}{|T|}$, 나머지에게 $0$을 주므로, 두 벡터가 같은 것은 $|T| = N$, 곧 $T = I$일 때뿐입니다.
:::
