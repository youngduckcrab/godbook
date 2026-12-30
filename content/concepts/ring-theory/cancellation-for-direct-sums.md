---
title: 직합의 소거
title_en: Cancellation for Direct Sums
aliases: [직합의 약분, 직합 중복도로 동형 판정, cancellation of direct summands, cancellation law for modules of finite length]
kind: corollary
field: ring-theory
msc: ["16D70", "16G20"]
level: undergrad
summary: 유한 길이인 가군이 동형인지는 직기약가군마다의 직합 중복도가 같은지로 안다. 따라서 직합의 양쪽에 있는 같은 가군은 지울 수 있고, 같은 개수씩 더한 것이 동형이면 처음의 가군도 동형이다. 직합인자는 직기약인 조각 가운데 일부의 직합과 동형이다. 퀴버의 유한차원 표현에서도 같다.
requires: [set, function, field, mathematical-induction, ring, left-module, homomorphism-of-left-modules, direct-sum-of-left-modules, composition-series-of-a-left-module, quiver, representation-of-a-quiver, direct-sum-of-quiver-representations, representations-as-modules-over-the-path-algebra, indecomposable-module, krull-schmidt-theorem]
proof: full
sources:
  - ref: krause-quivers-reflection-functors
    loc: "Theorem 2.4.1 과 그 뒤의 문단, p.7"
    checked: original
    note: "출처는 분해의 유일성을 증명하고, 유한차원 표현의 분류가 직기약 표현의 분류로 줄어든다고 적는다. 이 항목은 그 유일성에서 따라 나오는 것을 직합 중복도의 셈으로 적은 것이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "Theorem 2.19, p.29; 2.8 끝의 Exercise, p.29; Example 5.8, p.81"
    checked: original
    note: "Theorem 2.19 는 유한차원 표현의 분해의 유일성이다. Exercise 의 A ⊕ A ≅ M ⊕ M 이고 A ≇ M 인 가군은 유한 길이가 아닐 때 (3)이 성립하지 않을 수 있음을 보여 주는 예이기도 하다. 예시 '화살표 하나의 표현의 직합인자'가 쓰는 세 가지 직기약 표현은 Example 5.8 에 있다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 유한체 위 작은 행렬의 전수 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$R$은 단위원을 갖는 [[ring|환]]이고 $M$, $M'$, $L$, $N$은 유한 길이인 왼쪽 $R$-가군이다. [[left-module|왼쪽 가군]]의 부분가군, [[homomorphism-of-left-modules|왼쪽 가군의 준동형]]의 $\cong$, [[direct-sum-of-left-modules|왼쪽 가군의 유한 직합]]의 직합, 내부 직합, $M^n$을 쓴다. 유한 길이는 [[composition-series-of-a-left-module|왼쪽 가군의 조성열과 조르당–횔더 정리]]의 것, 직기약가군, 직기약 표현, 직합인자는 [[indecomposable-module|직기약가군과 직기약 표현]]의 것, 직합 중복도 $\operatorname{mult}_X$는 [[krull-schmidt-theorem|크룰–슈미트 정리]]의 (3)의 것이다.

1. (동형 판정) $M \cong M'$인 것은 정확히 유한 길이인 모든 직기약가군 $X$에서 $\operatorname{mult}_X(M) = \operatorname{mult}_X(M')$일 때이다.
2. (소거) $M \oplus L \cong M' \oplus L$이면 $M \cong M'$이다.
3. (거듭한 직합) $n \ge 1$이고 $M^n \cong M'^n$이면 $M \cong M'$이다.
4. (직합인자) $M$이 직기약가군인 부분가군 $N_1, \dots, N_s$의 내부 직합이라 하자($s \ge 0$). 다음 셋은 동치이다.
   - (가) $N$은 $M$의 어떤 직합인자와 동형이다.
   - (나) 유한 길이인 모든 직기약가군 $X$에서 $\operatorname{mult}_X(N) \le \operatorname{mult}_X(M)$이다.
   - (다) $\{1, \dots, s\}$의 부분집합 $S$가 있어 $N$은 $j \in S$인 $N_j$들의 합과 동형이다.
5. (표현의 경우) $F$가 [[field|체]], $Q$가 [[quiver|퀴버]]이고 $V$, $V'$, $W$가 $Q$의 $F$ 위의 유한차원 [[representation-of-a-quiver|표현]]이라 하자.
   - (i) $V \cong V'$인 것은 정확히 유한차원인 모든 직기약 표현 $X$에서 $\operatorname{mult}_X(V) = \operatorname{mult}_X(V')$일 때이다.
   - (ii) $V \oplus W \cong V' \oplus W$이면 $V \cong V'$이다. $n \ge 1$이고 $V^n \cong V'^n$이면 $V \cong V'$이다.
   - (iii) $V$가 직기약 표현인 부분표현 $U^{(1)}, \dots, U^{(s)}$의 내부 직합이면($s \ge 0$), $V$의 모든 [[direct-sum-of-quiver-representations|직합인자]]는 어떤 $S \subseteq \{1, \dots, s\}$에 대하여 $k \in S$인 $U^{(k)}$들의 직합과 동형이다.
6. (유한 길이가 아닐 때) $F$가 체이고 $E$가 유한 개를 뺀 항이 모두 $0$인 $F$의 원소의 열 전체의 벡터공간이면 $F \oplus E \cong \{0\} \oplus E$이지만 $F$와 $\{0\}$은 동형이 아니다.
:::

:::english
$R$ is a ring with identity and $M$, $M'$, $L$, $N$ are left $R$-modules of finite length. Submodules of left modules, the $\cong$ of homomorphisms of left modules, and the direct sum, internal direct sum and $M^n$ of finite direct sums of left modules are used. Finite length is that of the item on composition series and the Jordan–Hölder theorem for left modules, indecomposable modules, indecomposable representations and direct summands are those of the item on indecomposable modules and representations, and the multiplicity $\operatorname{mult}_X$ as a direct summand is that of (3) of the Krull–Schmidt theorem.

1. (Criterion for isomorphism) $M \cong M'$ exactly when $\operatorname{mult}_X(M) = \operatorname{mult}_X(M')$ for all indecomposable modules $X$ of finite length.
2. (Cancellation) If $M \oplus L \cong M' \oplus L$, then $M \cong M'$.
3. (Repeated direct sums) If $n \ge 1$ and $M^n \cong M'^n$, then $M \cong M'$.
4. (Direct summands) Let $M$ be the internal direct sum of submodules $N_1, \dots, N_s$ that are indecomposable modules ($s \ge 0$). The following three are equivalent.
   - (a) $N$ is isomorphic to some direct summand of $M$.
   - (b) $\operatorname{mult}_X(N) \le \operatorname{mult}_X(M)$ for all indecomposable modules $X$ of finite length.
   - (c) There is a subset $S$ of $\{1, \dots, s\}$ such that $N$ is isomorphic to the sum of the $N_j$ with $j \in S$.
5. (The case of representations) Let $F$ be a field, $Q$ a quiver, and $V$, $V'$, $W$ finite-dimensional representations of $Q$ over $F$.
   - (i) $V \cong V'$ exactly when $\operatorname{mult}_X(V) = \operatorname{mult}_X(V')$ for all finite-dimensional indecomposable representations $X$.
   - (ii) If $V \oplus W \cong V' \oplus W$, then $V \cong V'$. If $n \ge 1$ and $V^n \cong V'^n$, then $V \cong V'$.
   - (iii) If $V$ is the internal direct sum of subrepresentations $U^{(1)}, \dots, U^{(s)}$ that are indecomposable representations ($s \ge 0$), then every direct summand of $V$ is isomorphic to the direct sum of the $U^{(k)}$ with $k \in S$ for some $S \subseteq \{1, \dots, s\}$.
6. (Without finite length) If $F$ is a field and $E$ is the vector space of all sequences of elements of $F$ in which all but finitely many terms are $0$, then $F \oplus E \cong \{0\} \oplus E$, but $F$ and $\{0\}$ are not isomorphic.
:::

## 직관

크룰–슈미트 정리가 있으면 유한 길이인 가군의 직합을 자연수의 덧셈처럼 다룰 수 있습니다. 가군 $M$은 "직기약가군 $X$가 몇 번"이라는 수의 모임으로 정해지고, 직합은 이 수를 더하는 일입니다. 수의 등식 $a + c = b + c$에서 $c$를 지울 수 있고 $na = nb$에서 $n$으로 나눌 수 있으므로 (2)와 (3)이 나옵니다.

(4)는 자연수의 약수와 닮았습니다. $12$의 약수가 소인수 $2, 2, 3$ 가운데 몇 개를 골라 곱한 것이듯, $M$의 직합인자는 직기약인 조각 가운데 몇 개를 골라 더한 것과 동형입니다. 골라 더한 것과 "같다"고는 할 수 없습니다. $F^2$의 직합인자는 원점을 지나는 직선 전부이지만 $N_1$, $N_2$로 고를 수 있는 직선은 둘뿐입니다.

직합이 아닌 관계에서는 이런 지우기가 되지 않습니다. 부분표현과 몫표현이 각각 동형이어도 가운데 표현은 동형이 아닐 수 있습니다.

## 증명

:::idea
$\operatorname{mult}_X$는 직합을 덧셈으로 바꾼다. (1)을 보이면 나머지는 정수의 덧셈이다. (1)은 한 분해의 마지막 조각과 동형인 것을 다른 분해에서 찾아 짝지우고 나머지를 귀납 가정에 넘겨 보인다.
:::

:::hint
$\operatorname{mult}_X(M^n) = n \operatorname{mult}_X(M)$이다.
:::

:::proof
**(1).** $M \cong M'$이면 [[krull-schmidt-theorem|크룰–슈미트 정리]]의 (3)의 (i)에 의해 직합 중복도가 모두 같다.

거꾸로를 보이기 위해 다음을 먼저 보인다. 직기약가군이고 유한 길이인 $Y_1, \dots, Y_t$와 $N_1, \dots, N_s$가 있고, 유한 길이인 모든 직기약가군 $X$에서 $Y_k \cong X$인 $k$의 개수가 $N_j \cong X$인 $j$의 개수 이하이면, 모든 $k$에서 $Y_k \cong N_{\tau(k)}$인 단사 $\tau : \{1, \dots, t\} \to \{1, \dots, s\}$가 있다. $t$에 관한 [[mathematical-induction|귀납법]]을 쓴다. $t = 0$이면 빈 함수를 $\tau$로 둔다. $t \ge 1$이라 하자. $X = Y_t$를 넣으면 $N_l \cong Y_t$인 $l$이 있다. $Y_t$와 $N_l$을 뺀 두 열에서는, $X \cong Y_t$이면 두 개수가 모두 $1$씩 줄고 $X \cong Y_t$가 아니면 두 개수가 변하지 않으므로 가정이 그대로 성립한다. 귀납 가정으로 얻은 $\{1, \dots, t - 1\}$에서 $\{1, \dots, s\} - \{l\}$로의 단사에 $\tau(t) = l$을 더하면 된다.

모든 $X$에서 $\operatorname{mult}_X(M) = \operatorname{mult}_X(M')$이라 하자. [[indecomposable-module|직기약가군과 직기약 표현]]의 (3)의 (i)에 의해 $M \cong \bigoplus_{k=1}^{t} Y_k$이고 $M' \cong \bigoplus_{j=1}^{s} N_j$인 직기약가군의 열이 있다. 방금 보인 것을 두 방향으로 쓰면 $\{1, \dots, t\}$에서 $\{1, \dots, s\}$로의 단사와 그 반대 방향의 단사가 있으므로 $t = s$이고, 유한집합의 원소의 개수가 같으므로 $\tau$는 전단사이다. [[direct-sum-of-left-modules|왼쪽 가군의 유한 직합]]의 (1)의 (iii)과 (iv)에 의해 $M \cong \bigoplus_{k=1}^{t} N_{\tau(k)} \cong M'$이다.

**(2).** $M \oplus L$과 $M' \oplus L$은 유한 길이이다. 크룰–슈미트 정리의 (3)의 (i)과 (iii)에 의해 모든 $X$에서 $\operatorname{mult}_X(M) + \operatorname{mult}_X(L) = \operatorname{mult}_X(M') + \operatorname{mult}_X(L)$이다. $\operatorname{mult}_X(L)$은 정수이므로 $\operatorname{mult}_X(M) = \operatorname{mult}_X(M')$이고 (1)을 쓴다.

**(3).** $M^{n} \cong M^{n-1} \oplus M$이므로 크룰–슈미트 정리의 (3)의 (iii)을 되풀이해 쓰면 $\operatorname{mult}_X(M^n) = n \operatorname{mult}_X(M)$이다. $M^n \cong M'^n$이면 $n \operatorname{mult}_X(M) = n \operatorname{mult}_X(M')$이고 $n \ge 1$이므로 $\operatorname{mult}_X(M) = \operatorname{mult}_X(M')$이다. (1)을 쓴다.

**(4).** (가)⇒(나). $M$이 $N$과 동형인 $N_0$과 $N_0'$의 내부 직합이면 $M \cong N \oplus N_0'$이고 $N_0'$은 유한 길이이다. 따라서 $\operatorname{mult}_X(M) = \operatorname{mult}_X(N) + \operatorname{mult}_X(N_0') \ge \operatorname{mult}_X(N)$이다.

(나)⇒(다). $N \cong \bigoplus_{k=1}^{t} Y_k$인 직기약가군의 열을 잡는다. $\operatorname{mult}_X(N)$은 $Y_k \cong X$인 $k$의 개수이고 $\operatorname{mult}_X(M)$은 $N_j \cong X$인 $j$의 개수이므로 (1)의 증명의 둘째 문단에 의해 $Y_k \cong N_{\tau(k)}$인 단사 $\tau$가 있다. $S$를 $\tau$의 값 전체의 집합이라 하자. $M$이 $N_1, \dots, N_s$의 내부 직합이므로 $j \in S$인 $N_j$들의 합은 이들의 내부 직합이고, $\bigoplus_{k=1}^{t} N_{\tau(k)} \cong N$과 동형이다.

(다)⇒(가). $j \in S$인 $N_j$들의 합을 $N_0$, 나머지 $N_j$들의 합을 $N_0'$이라 하자. $M$의 원소를 $N_1, \dots, N_s$의 원소의 합으로 적는 방법이 하나뿐이므로 $N_0$의 원소와 $N_0'$의 원소의 합으로 적는 방법도 하나뿐이다. 따라서 $M$은 $N_0$, $N_0'$의 내부 직합이고 $N_0$은 $M$의 직합인자이다.

**(5).** [[representations-as-modules-over-the-path-algebra|표현은 경로 대수의 가군이다]]의 (6)의 (i)에 의해 유한차원 표현 $V$의 $\mathsf{M}(V)$는 유한 길이이고, 그 (4)의 (ii)에 의해 $V \cong V'$인 것은 $\mathsf{M}(V) \cong \mathsf{M}(V')$인 것과 같으며, (5)의 (iii)에 의해 $\mathsf{M}(V \oplus W) \cong \mathsf{M}(V) \oplus \mathsf{M}(W)$이고 $\mathsf{M}(V^n) \cong \mathsf{M}(V)^n$이다. 따라서 (ii)는 (2)와 (3)을 $\mathsf{M}(V)$, $\mathsf{M}(V')$, $\mathsf{M}(W)$에 쓴 것이다.

(i) $V \cong V'$이면 $\mathsf{M}(V) \cong \mathsf{M}(V')$이고, $\operatorname{mult}_X(V) = \operatorname{mult}_{\mathsf{M}(X)}(\mathsf{M}(V))$이므로 두 직합 중복도가 같다. 거꾸로 유한차원인 모든 직기약 표현 $X$에서 $\operatorname{mult}_X(V) = \operatorname{mult}_X(V')$이라 하자. $Y$가 유한 길이인 직기약 왼쪽 $FQ$-가군이라 하자. $\operatorname{mult}_Y(\mathsf{M}(V)) \ne 0$이거나 $\operatorname{mult}_Y(\mathsf{M}(V')) \ne 0$이면 $Y$는 $\mathsf{M}(V)$나 $\mathsf{M}(V')$의 부분가군과 동형이고, 그 (5)의 (i)에 의해 $V$나 $V'$의 부분표현 $X$에 대한 $\mathsf{M}(X)$와 동형이다. $X$는 유한차원이고 직기약 표현이므로 $\operatorname{mult}_Y(\mathsf{M}(V)) = \operatorname{mult}_X(V) = \operatorname{mult}_X(V') = \operatorname{mult}_Y(\mathsf{M}(V'))$이다. 둘 다 $0$이면 물론 같다. (1)에 의해 $\mathsf{M}(V) \cong \mathsf{M}(V')$이고 $V \cong V'$이다.

(iii) $U$가 $V$의 직합인자이면 $\mathsf{M}(U)$는 $\mathsf{M}(V)$의 직합인자이고, $\mathsf{M}(V)$는 직기약가군 $\mathsf{M}(U^{(1)}), \dots, \mathsf{M}(U^{(s)})$의 내부 직합이다. (4)에 의해 $\mathsf{M}(U)$는 $k \in S$인 $\mathsf{M}(U^{(k)})$들의 합과 동형이고, 이것은 그 직합, 곧 $k \in S$인 $U^{(k)}$들의 직합의 $\mathsf{M}$과 동형이다.

**(6).** $(c, (x_1, x_2, \dots)) \in F \oplus E$를 $(0, (c, x_1, x_2, \dots)) \in \{0\} \oplus E$로 보내는 함수는 선형인 전단사이다. $F$는 $0$이 아닌 원소를 가지므로 $\{0\}$과 동형이 아니다.
:::

## 예시와 반례

:::example[유한 아벨군의 소거]
$A$, $B$, $C$가 유한 아벨군이고 $A \oplus C \cong B \oplus C$이면 $A \cong B$입니다. 유한 아벨군은 $\mathbb{Z}$-가군으로 유한 길이이기 때문입니다. $A \oplus A \cong B \oplus B$일 때도 $A \cong B$입니다.
:::

:::example[화살표 하나의 표현의 직합인자]
$1 \to 2$의 표현 $V$가 $V_1 = V_2 = F^2$이고 $V_a$의 계수가 $1$이면, $V$는 $\mathsf{S}_1$, $\mathsf{S}_2$와 항등함수 $F \to F$인 표현을 하나씩 더한 것과 동형입니다. 직합인자는 동형을 빼면 이 셋에서 고르는 $2^3 = 8$가지입니다. $V$의 부분표현 가운데 $\mathsf{S}_2$ 둘의 직합과 동형인 $(\{0\}, F^2)$은 이 목록에 없으므로 직합인자가 아닙니다.
:::

:::counterexample[거듭한 직합이 동형이어도 처음 것은 다를 수 있다]
유한 길이가 아니면 (3)이 성립하지 않을 수 있습니다. [[krull-schmidt-theorem|크룰–슈미트 정리]]의 (5)의 $D$와 $P$는 $D^2 \cong P^2$이지만 동형이 아닙니다.
:::

:::counterexample[부분표현과 몫표현은 지울 수 없다]
$1 \to 2$에서 항등함수 $F \to F$인 표현과 $\mathsf{S}_1 \oplus \mathsf{S}_2$는 모두 $\mathsf{S}_2$와 동형인 부분표현을 갖고 몫은 $\mathsf{S}_1$과 동형입니다. 그러나 앞의 것은 직기약 표현이고 뒤의 것은 그렇지 않으므로 둘은 동형이 아닙니다.
:::

## 확인 질문

:::check[(2)에서 L 만 유한 길이이면 어떨까요?]
이 항목의 증명은 그대로 쓸 수 없습니다. $M$과 $M'$의 직합 중복도가 정해져 있지 않기 때문입니다. 거꾸로 $M$과 $M'$이 유한 길이여도 $L$이 유한 길이가 아니면 (6)처럼 결론이 거짓일 수 있습니다.
:::

:::check[M 이 자신의 진부분가군인 직합인자와 동형일 수 있을까요?]
유한 길이이면 없습니다. $M \cong N$이고 $M$이 $N$, $N'$의 내부 직합이면 $M \oplus \{0\} \cong M \oplus N'$이므로 (2)에 의해 $N' = \{0\}$입니다. (6)의 $E$에서는 첫 항이 $0$인 열 전체가 $E$와 동형인 직합인자입니다.
:::
