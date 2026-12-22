---
title: 지표가 정해진 부분군의 개수
title_en: Counting Subgroups of Finite Index
aliases: [자유군의 지표 k 인 부분군의 개수, 유한생성 군의 지표가 유한한 부분군, number of subgroups of index k, subgroup growth]
kind: theorem
field: group-theory
msc: ["20E07", "20E05"]
level: undergrad
summary: 랭크가 n인 자유군에서 지표가 k인 부분군의 개수를 주는 점화식을 증명한다. 지표가 k인 부분군마다 그것을 1의 안정자로 하는 대칭군으로의 준동형이 (k − 1)!개 있다는 것이 바탕이다. 따라서 유한집합으로 생성되는 군은 지표가 k인 부분군을 유한 개만 갖는다. 지표가 소수인 정규부분군의 개수도 구한다.
requires: [set, subset, set-operations, function, function-composition, injective-surjective-bijective, inverse-function, image-and-preimage, adding-or-removing-an-element, finite-set, number-of-elements-is-unique, subset-of-finite-set, disjoint-union-count, image-of-finite-set, number-of-functions, number-of-injections, sum-over-a-finite-set, counting-by-fibres, factorial, prime-number, prime-power-divisors, integers-modulo-n, group-of-units-modulo-n, group, subgroup, subgroup-examples, number-groups, power-in-a-group, order-divides-group-order, classification-of-cyclic-groups, group-homomorphism, homomorphism-kernel-and-image, first-isomorphism-theorem, normal-subgroup, quotient-group, canonical-homomorphism, symmetric-group, order-of-symmetric-group, group-action, group-action-examples, orbit-of-an-action, stabilizer-and-fixed-points, orbit-stabilizer-theorem, left-coset, lagrange-theorem, subgroup-generated-by-a-subset, free-group, universal-property-of-free-groups, subgroups-of-free-group-examples]
proof: full
sources:
  - ref: kapovich-myasnikov-stallings-foldings
    loc: "Definition 8.1, Proposition 8.3 과 그 증명, p. 20–21"
    checked: original
    note: "Proposition 8.3 은 자유군 F(X) 의 부분군 H 의 지표가 유한한 것이 H 의 그래프가 유한하고 X-정칙인 것과 같고, 지표가 꼭짓점의 개수라는 것이다. X-정칙은 꼭짓점마다 글자와 역글자 하나하나에 대해 나가는 변이 정확히 하나씩 있다는 뜻이다. 꼭짓점에 1, …, k 의 이름을 붙이면 글자마다 치환이 하나씩 나오고, 이것이 (1)과 (2)의 증명에서 세는 준동형이다. 이 항목은 그 준동형의 개수에서 부분군의 개수를 얻는다."
  - ref: niu-finitely-generated-free-groups
    loc: "Theorem 5 와 그 증명, p. 5–6; Theorem 6 의 증명, p. 6–7"
    checked: original
    note: "Theorem 5 는 글자가 둘인 자유군의 지표가 3 인 부분군을 모두 적으라는 문제이고, Theorem 6 의 증명은 지표가 3 인 피복 공간의 그림 가운데 넷이 정규라고 적는다. (5)에서 n = 2, p = 3 으로 두어도 정규부분군은 4 개이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
준동형, 부분군, 지표 $[G : H]$, 대칭군 $S_k = S_{\{1, \dots, k\}}$는 [[group-homomorphism|군 준동형]], [[subgroup|부분군]], [[lagrange-theorem|라그랑주 정리]], [[symmetric-group|대칭군]]의 것이고, 계승 $k!$은 [[factorial|계승]]의 것이다. $0!$은 쓰지 않는다. 추이적 작용은 [[orbit-of-an-action|궤도]]의 것이고, 유한집합 위의 합은 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다. $k$는 자연수이다.

$G$가 군이고 $\theta : G \to S_k$가 준동형이면 $G$는 $\{1, \dots, k\}$에 $g \cdot i = \theta(g)(i)$로 작용한다([[group-action|군의 작용]]의 (3)). 이 작용이 추이적이면 $\theta$가 **추이적**이라 하고, $1$의 안정자를
$$
H_\theta = \{g \in G : \theta(g)(1) = 1\}
$$
로 쓴다. 이 두 말은 이 항목에서 쓴다.

1. (부분군과 준동형) $G$가 군이라 하자.
   - (i) 준동형 $\theta : G \to S_k$가 추이적인 것은 정확히 $H_\theta$의 지표가 $k$일 때이다.
   - (ii) $H$가 $G$의 지표가 $k$인 부분군이면, $H_\theta = H$인 준동형 $\theta : G \to S_k$는 $k \ge 2$일 때 정확히 $(k - 1)!$개, $k = 1$일 때 정확히 $1$개 있다.
2. (점화식) $S$가 원소가 $n \ge 1$개인 유한집합이라 하자. 모든 자연수 $k$에 대하여 $F(S)$의 지표가 $k$인 부분군은 유한 개이다. 그 개수를 $N_k$로 쓰면
   $$
   \begin{aligned}
   &k \cdot (k!)^{n-1} \\
   &= N_k + \sum_{i \in I_k} ((k - i)!)^{n-1} N_i, \\
   &\quad I_k = \{1, \dots, k - 1\}
   \end{aligned}
   $$
   이다. $k = 1$이면 합은 공집합 위의 합 $0$이고 $N_1 = 1$이다.
3. (작은 값) $n = 2$이면 $N_1, \dots, N_5$는 차례로 $1, 3, 13, 71, 461$이고, $n = 3$이면 $N_1, \dots, N_4$는 차례로 $1, 7, 97, 2143$이다. $n = 1$이면 모든 $k$에서 $N_k = 1$이다.
4. (유한생성 군) $G$가 유한집합으로 생성되는 군이면, 모든 자연수 $k$에 대하여 $G$의 지표가 $k$인 부분군은 유한 개이다. $G$가 원소가 $n \ge 1$개인 유한집합으로 생성되면 그 개수는 (2)의 $N_k$ 이하이고, 따라서 $k \cdot (k!)^{n-1}$ 이하이다.
5. (지표가 소수인 정규부분군) $S$가 원소가 $n \ge 1$개인 유한집합이고 $p$가 소수라 하자. $F(S)$의 지표가 $p$인 정규부분군은 유한 개이고, 그 개수를 $M$이라 하면 $(p - 1)M = p^n - 1$이다.
:::

:::english
Homomorphisms, subgroups, the index $[G : H]$, the symmetric group $S_k$, factorials, transitive actions and sums over finite sets are as in the corresponding entries. We do not use $0!$. Let $k$ be a positive integer.

If $G$ is a group and $\theta : G \to S_k$ is a homomorphism, then $G$ acts on $\{1, \dots, k\}$ by $g \cdot i = \theta(g)(i)$. We call $\theta$ transitive if this action is transitive, and write $H_\theta = \{g \in G : \theta(g)(1) = 1\}$ for the stabilizer of $1$.

(1) Let $G$ be a group. (i) A homomorphism $\theta : G \to S_k$ is transitive if and only if $H_\theta$ has index $k$. (ii) If $H$ is a subgroup of index $k$ in $G$, then the number of homomorphisms $\theta : G \to S_k$ with $H_\theta = H$ is exactly $(k - 1)!$ if $k \ge 2$, and exactly $1$ if $k = 1$.

(2) Let $S$ be a finite set with $n \ge 1$ elements. For every positive integer $k$ the group $F(S)$ has only finitely many subgroups of index $k$. If $N_k$ denotes their number, then $k \cdot (k!)^{n-1} = N_k + \sum_{i \in \{1, \dots, k-1\}} ((k - i)!)^{n-1} N_i$. For $k = 1$ the sum is the empty sum $0$, and $N_1 = 1$.

(3) For $n = 2$ the numbers $N_1, \dots, N_5$ are $1, 3, 13, 71, 461$, and for $n = 3$ the numbers $N_1, \dots, N_4$ are $1, 7, 97, 2143$. For $n = 1$ we have $N_k = 1$ for every $k$.

(4) If $G$ is a group generated by a finite set, then for every positive integer $k$ the group $G$ has only finitely many subgroups of index $k$. If $G$ is generated by a finite set with $n \ge 1$ elements, their number is at most the $N_k$ of (2), and hence at most $k \cdot (k!)^{n-1}$.

(5) Let $S$ be a finite set with $n \ge 1$ elements and let $p$ be a prime. Then $F(S)$ has only finitely many normal subgroups of index $p$, and their number $M$ satisfies $(p - 1)M = p^n - 1$.
:::

## 직관

부분군을 직접 세는 대신 치환을 셉니다. 지표가 $k$인 부분군 $H$가 있으면 $G$는 왼쪽 잉여류 $k$개를 옮깁니다. 잉여류에 $1$부터 $k$까지 이름표를 붙이면 $S_k$로의 준동형이 됩니다. $H$ 자신의 이름표는 $1$로 정해 두고, 나머지 $k - 1$개의 이름표는 아무렇게나 붙입니다. 이름표를 붙이는 방법이 $(k - 1)!$가지이므로 부분군 하나가 준동형 $(k - 1)!$개를 줍니다.

자유군에서는 $S_k$로의 준동형이 모두 몇 개인지 바로 압니다. 글자마다 치환을 마음대로 정하면 되므로 $(k!)^n$개입니다. 이 가운데는 $1$이 $k$개의 점을 다 돌아다니지 못하는 것도 있습니다. $1$이 도는 점이 $i$개뿐이면 그 안에서는 지표가 $i$인 부분군이 보이고, 남은 $k - i$개의 점에서는 글자마다 아무 치환이나 일어납니다. $i$마다 나누어 세면 점화식이 나옵니다.

자유군이라는 것은 준동형의 개수가 $(k!)^n$이라는 데와 남은 점 위의 준동형을 셀 때 쓰입니다. 부분군 하나와 이름표 $(k - 1)!$개의 대응은 아무 군에서나 성립합니다.

## 증명

:::idea
지표가 $i \le k$인 부분군 $H$를 고정하고 $H_\theta = H$인 준동형 $\theta : G \to S_k$를 센다. $\theta$는 왼쪽 잉여류에 이름표를 붙이는 단사와, 이름표가 닿지 않은 점 위의 준동형으로 정확히 나뉜다.
:::

:::hint
이름표를 붙이는 단사는 $H$를 $1$로 보내야 한다. 나머지 잉여류 $i - 1$개를 $\{2, \dots, k\}$로 보내는 단사의 개수는 $P(k - 1, i - 1)$이다.
:::

:::hint
(4)에는 자유군에서 $G$로 가는 전사의 역상을 쓴다. (5)에는 $\mathbb{Z}_p$로 가는 자명하지 않은 준동형을 핵이 같은 것끼리 모은다.
:::

:::proof
$X = \{1, \dots, k\}$라 하고 군 $G$에서 $S_k$로의 준동형 전체의 집합을 $\mathcal{H}_k(G)$로 쓴다. $P(m, l)$은 [[number-of-injections|단사의 개수와 순열의 수]]의 것이고 "단사의 개수의 ($n$)"은 그 항목의 번호이다.

**준비: $H_\theta$를 정해 놓고 세기.** $H$가 $G$의 지표가 유한한 부분군이고 $i = [G : H] \le k$라 하자. $\mathcal{A}_H = \{\theta \in \mathcal{H}_k(G) : H_\theta = H\}$로 두고, $j(H) = 1$인 단사 $j : G/H \to X$ 전체의 집합을 $J$라 하자.

*$\theta$에서 $j$를 얻는다.* $\theta \in \mathcal{A}_H$이면 [[orbit-stabilizer-theorem|궤도–안정자 정리]]의 (1)에 의해, 모든 $g \in G$에서 $j_\theta(gH) = \theta(g)(1)$인 단사 $j_\theta : G/H \to X$가 정해지고 그 상은 $1$의 궤도이다. $j_\theta(H) = 1$이므로 $j_\theta \in J$이다.

*$j \in J$를 하나 정하고 $j_\theta = j$인 $\theta$를 센다.* $O = j(G/H)$, $Y = X - O$라 하자. $\theta \in \mathcal{A}_H$이고 $j_\theta = j$이면 $O$는 $1$의 궤도이므로 $O$와 $Y$는 불변이고(궤도의 (4), 군의 작용의 (5)의 (ii)), 작용을 $Y$로 제한한 것은 준동형 $\eta_\theta : G \to S_Y$를 준다. 또
$$
\begin{aligned}
&\theta(g)(j(aH)) \\
&= \theta(g)(\theta(a)(1)) \\
&= \theta(ga)(1) = j(gaH)
\end{aligned}
\qquad (\ast)
$$
이므로 $O$ 위에서 $\theta(g)$의 값은 $j$로 정해지고, $\theta$는 $\eta_\theta$로 정해진다. 거꾸로 $\eta : G \to S_Y$가 준동형이면, $O$에서는 $g \cdot j(aH) = j(gaH)$로, $Y$에서는 $g \cdot q = \eta(g)(q)$로 정한 것은 $G$의 $X$ 위의 작용이다. $O$ 위의 것은 잉여류 위의 왼쪽 곱 작용([[group-action-examples|군의 작용의 예]]의 (5))을 $j$로 옮긴 것이기 때문이다. 이 작용이 정하는 준동형을 $\theta$라 하면 $\theta(g)(1) = g \cdot j(H) = j(gH)$이다. 이 값이 $1 = j(H)$인 것은 $gH = H$, 곧 $g \in H$인 것과 같으므로 $H_\theta = H$이고, $j_\theta = j$, $\eta_\theta = \eta$이다. 따라서 $\theta$를 $\eta_\theta$로 보내는 것은 $j_\theta = j$인 $\theta \in \mathcal{A}_H$ 전체에서 준동형 $G \to S_Y$ 전체의 집합으로의 전단사이다.

*$J$의 원소의 개수.* $j \in J$를 $G/H - \{H\}$로 제한하면 $X - \{1\}$로의 단사이고, 그런 단사마다 $j(H) = 1$로 늘린 것이 $J$의 원소이다. $G/H - \{H\}$는 원소가 $i - 1$개, $X - \{1\}$은 원소가 $k - 1$개이므로 단사의 개수의 (7)에 의해
$$
|J| = P(k - 1, i - 1)
\qquad (\dagger)
$$
이다. $i \le k$이므로 단사의 개수의 (3)에 의해 이 수는 $1$ 이상이다.

이제 $q_k = P(k - 1, k - 1)$로 두자. 단사의 개수의 (5)의 (i)에 의해 $q_1 = 1$이고 $k \ge 2$이면 $q_k = (k - 1)!$이다. 같은 항목의 (4)와 (5)의 (i)에 의해 $k! = P(k, k) = k\,q_k$이다.

**(1)** (i) 궤도–안정자 정리의 (2)에 의해 $1$의 궤도 $O$는 원소가 $[G : H_\theta]$개이다. $O \subseteq X$이고 $|X| = k$이므로 $O = X$인 것은 $[G : H_\theta] = k$인 것과 같다([[subset-of-finite-set|유한집합의 부분집합]]의 (2)). $O = X$인 것은 $\theta$가 추이적인 것과 같다(궤도의 (6)).

(ii) 준비에서 $i = k$로 둔다. $j \in J$이면 $j(G/H)$는 원소가 $k$개이므로 $X$ 전체이고 $Y = \emptyset$이다. $S_\emptyset$은 원소가 하나인 군이므로 준동형 $G \to S_\emptyset$은 하나뿐이다. 곧 $j \in J$마다 $j_\theta = j$인 $\theta$가 정확히 하나 있으므로 $|\mathcal{A}_H| = |J| = q_k$이다.

**(2)** $F = F(S)$라 하자. $Y$가 유한집합이면 [[universal-property-of-free-groups|자유군의 보편 성질]]의 (1)에 의해 준동형 $F \to S_Y$ 전체의 집합에서 $(S_Y)^S$로의 전단사가 있으므로, [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)에 의해 준동형 $F \to S_Y$는 $|S_Y|^n$개이다. $Y$의 원소가 $l \ge 1$개이면 $|S_Y| = l!$이다([[order-of-symmetric-group|대칭군의 원소의 개수]]의 (3)). 특히 $|\mathcal{H}_k(F)| = (k!)^n$이다.

*부분군 하나에 딸린 준동형의 개수.* $H$가 지표가 $i \le k$인 부분군이고 $j \in J$이면 $Y = X - j(G/H)$는 원소가 $k - i$개이다. 따라서 준비와 $(\dagger)$, [[counting-by-fibres|섬유로 나누어 세기 (덧셈 원리)]]의 (3)에 의해, $|\mathcal{A}_H|$는 $i = k$이면 $q_k$이고 $i < k$이면
$$
m_i = P(k - 1, i - 1) \cdot ((k - i)!)^n
$$
이다. $m_k = q_k$로 두면 모든 $i$에서 $|\mathcal{A}_H| = m_i \ge 1$이고, 이 수는 $H$가 아니라 $i$로 정해진다. $i < k$이면 단사의 개수의 (5)의 (i)과 (ii)에 의해 $P(k - 1, i - 1) \cdot (k - i)! = q_k$이므로, $i < k$에서
$$
m_i = q_k \cdot ((k - i)!)^{n-1}
\qquad (\ddagger)
$$
이다.

*유한 개이다.* $\theta \in \mathcal{H}_k(F)$이면 $[F : H_\theta]$는 $1$의 궤도의 원소의 개수이므로 $1$ 이상 $k$ 이하이다. $1 \le i \le k$인 $i$에 대하여 $\mathcal{H}_{k,i} = \{\theta \in \mathcal{H}_k(F) : [F : H_\theta] = i\}$라 하고 지표가 $i$인 부분군 전체의 집합을 $\mathcal{S}_i$라 하자. $\theta$를 $H_\theta$로 보내는 함수 $\mathcal{H}_{k,i} \to \mathcal{S}_i$에서 $H \in \mathcal{S}_i$ 위의 섬유는 $\mathcal{A}_H$이고 공집합이 아니다. 따라서 이 함수는 전사이고 $\mathcal{S}_i$는 유한집합이다([[image-of-finite-set|유한집합의 상]]의 (4)). $|\mathcal{S}_i| = N_i$이고, 섬유마다 원소가 $m_i$개이므로 $|\mathcal{H}_{k,i}| = N_i m_i$이다.

*더하기.* $\theta$를 $[F : H_\theta]$로 보내는 함수 $\mathcal{H}_k(F) \to \{1, \dots, k\}$의 섬유로 나누어 세면
$$
\begin{aligned}
(k!)^n &= \sum_{i \in \{1, \dots, k\}} N_i m_i \\
&= N_k q_k + \sum_{i \in \{1, \dots, k-1\}} N_i m_i
\end{aligned}
$$
이다. 왼쪽은 $k! \cdot (k!)^{n-1} = q_k \cdot k \cdot (k!)^{n-1}$이고 오른쪽의 $m_i$는 $(\ddagger)$이다. $q_k \ne 0$이므로 양변을 $q_k$로 나누면 점화식이다.

**(3)** $n = 2$이면 점화식은 $N_k = k \cdot k! - \sum_{i \in \{1, \dots, k-1\}} (k - i)!\,N_i$이고
$$
\begin{aligned}
N_2 &= 4 - 1 = 3, \\
N_3 &= 18 - (2 + 3) = 13, \\
N_4 &= 96 - (6 + 6 + 13) = 71, \\
N_5 &= 600 - (24 + 18 \\
&\qquad\quad + 26 + 71) = 461
\end{aligned}
$$
이다. $n = 3$이면 $N_k = k \cdot (k!)^2 - \sum_{i \in \{1, \dots, k-1\}} ((k - i)!)^2 N_i$이고
$$
\begin{aligned}
N_2 &= 8 - 1 = 7, \\
N_3 &= 108 - (4 + 7) = 97, \\
N_4 &= 2304 - (36 + 28 + 97) \\
&= 2143
\end{aligned}
$$
이다. $n = 1$이면 점화식은 $k = N_k + \sum_{i \in \{1, \dots, k-1\}} N_i$이다. $k$보다 작은 $i$에서 $N_i = 1$이면 $N_k = k - (k - 1) = 1$이므로 귀납법으로 모든 $k$에서 $N_k = 1$이다.

**(4)** $G$가 유한집합 $E$로 생성된다고 하자. $E = \emptyset$이면 $G = \{e\} = \langle \{e\} \rangle$이므로 $n = |E| \ge 1$이라 해도 된다. 보편 성질의 (2)의 (i)에 의해 전사인 준동형 $\pi : F(E) \to G$가 있다. $H$가 $G$의 지표가 $k$인 부분군이면 $H' = \{w \in F(E) : \pi(w) \in H\}$은 $F(E)$의 부분군이다. $w^{-1}w' \in H'$인 것은 $\pi(w)^{-1}\pi(w') \in H$인 것과 같으므로 $wH'$을 $\pi(w)H$로 보내는 것은 $F(E)/H'$에서 $G/H$로의 전단사이고, $H'$의 지표도 $k$이다. $\pi$가 전사이므로 $\pi(H') = H$이고, $H$를 $H'$으로 보내는 함수는 단사이다. 따라서 $G$의 지표가 $k$인 부분군은 유한 개이고 그 개수는 $N_k$ 이하이다. (2)의 합의 항은 $0$ 이상이므로 $N_k \le k \cdot (k!)^{n-1}$이다.

**(5)** $F = F(S)$라 하자. 보편 성질의 (1)과 함수의 개수의 (3)에 의해 준동형 $F \to (\mathbb{Z}_p, +)$는 $p^n$개이다. 이 가운데 자명하지 않은 것 전체의 집합을 $\mathcal{Q}$라 하면 $|\mathcal{Q}| = p^n - 1$이다. [[order-divides-group-order|원소의 위수와 군의 위수]]의 (3)에 의해 $\mathbb{Z}_p$의 부분군은 $\{[0]\}$과 $\mathbb{Z}_p$뿐이므로, $f \in \mathcal{Q}$이면 $f$의 상은 $\mathbb{Z}_p$이고 [[first-isomorphism-theorem|제1 동형 정리]]의 (3)에 의해 $\operatorname{Ker} f$는 지표가 $p$인 정규부분군이다.

$N$이 $F$의 지표가 $p$인 정규부분군이라 하고 $\operatorname{Ker} f = N$인 $f \in \mathcal{Q}$를 세자. $F/N$은 원소가 $p$개이므로 원소의 위수와 군의 위수의 (3)에 의해 순환군이고 $(\mathbb{Z}_p, +)$와 동형이다([[classification-of-cyclic-groups|순환군의 분류]]의 (2)). 표준 준동형 $F \to F/N$과 이 동형사상을 합성하면 $\operatorname{Ker} f_0 = N$인 $f_0 \in \mathcal{Q}$를 얻는다. $f_0(a) = [1]$인 $a \in F$를 하나 잡는다.

- $\operatorname{Ker} f = N$이면 $a \notin N$이므로 $f(a) \ne [0]$이다. $g \in F$이고 $f_0(g) = [m]$이면 $f_0(a^{-m}g) = [0]$이므로 $a^{-m}g \in N$이고 $f(g) = m \cdot f(a)$이다. 따라서 $f$는 $f(a)$로 정해진다.
- $u \in \mathbb{Z}_p$이고 $u \ne [0]$이면, $g$에서의 값이 $\mathbb{Z}_p$의 곱 $u\,f_0(g)$인 함수 $f$는 분배법칙에 의해 준동형이고 $f(a) = u$이다. $u$는 곱셈의 역원을 가지므로([[group-of-units-modulo-n|법 n의 단원군]]의 (6)과 (3)) $u\,f_0(g) = [0]$인 것은 $f_0(g) = [0]$인 것과 같고, $\operatorname{Ker} f = N$이다.

따라서 $f$를 $f(a)$로 보내는 것은 $\operatorname{Ker} f = N$인 $f \in \mathcal{Q}$ 전체에서 $\mathbb{Z}_p - \{[0]\}$으로의 전단사이고, 그런 $f$는 $p - 1$개이다. $f$를 $\operatorname{Ker} f$로 보내는 함수는 $\mathcal{Q}$에서 지표가 $p$인 정규부분군 전체의 집합으로의 전사이므로 그 집합은 유한집합이고, 섬유로 나누어 세면 $p^n - 1 = (p - 1)M$이다.
:::

## 예시와 반례

:::example[지표가 $2$인 부분군]
점화식에서 $k = 2$이면 $2 \cdot 2^{n-1} = N_2 + N_1$이므로 $N_2 = 2^n - 1$입니다. 지표가 $2$인 부분군은 모두 정규부분군이므로 (5)에서 $p = 2$로 두어도 같은 값을 얻습니다. $n = 2$이면 $3$이고, 이 셋은 [[subgroups-of-free-group-examples|랭크 2 인 자유군의 부분군의 예]]의 (1)에 적혀 있습니다.
:::

:::example[$n = 2$, $k = 3$에서 준동형 $36$개 나누기]
글자가 둘이면 $S_3$으로의 준동형은 $6^2 = 36$개입니다. $1$의 궤도가 $\{1\}$인 것은 $2$와 $3$ 위에서만 움직이는 $2^2 = 4$개입니다. 궤도의 원소가 둘인 것은 지표가 $2$인 부분군 $3$개마다 $P(2, 1) \cdot 1 = 2$개씩 모두 $6$개입니다. 남은 $26$개가 추이적이고, 부분군마다 $2! = 2$개씩이므로 지표가 $3$인 부분군은 $13$개입니다. (5)에 의해 이 가운데 정규부분군은 $(3^2 - 1)/2 = 4$개이고, 나머지 $9$개는 정규부분군이 아닙니다.
:::

:::counterexample[글자가 무한히 많은 자유군]
$S$가 무한집합이면 $F(S)$는 지표가 $2$인 부분군을 무한히 많이 갖습니다. $s \in S$마다 $s$를 $[1]$로, 나머지 글자를 $[0]$으로 보내는 준동형 $F(S) \to (\mathbb{Z}_2, +)$의 핵은 지표가 $2$이고, 이 핵은 $S$의 원소 가운데 $s$만 빼고 모두 갖습니다. 그래서 $s$가 다르면 핵도 다릅니다. (4)에서 유한집합으로 생성된다는 가정을 뺄 수 없습니다.
:::

:::counterexample[지표가 무한한 부분군은 유한 개가 아닐 수 있다]
$x \ne y$이고 $F = F(\{x, y\})$이면 자연수 $m$마다 $\langle \{x^m\} \rangle$은 지표가 무한한 부분군이고, $m$이 다르면 서로 다릅니다. 글자가 둘뿐인 자유군에도 지표가 무한한 부분군은 무한히 많습니다.
:::

## 확인 질문

:::check[(1)의 (ii)에서 $1$ 대신 $2$의 안정자를 쓰면 개수가 달라지는가?]
$k \ge 2$일 때 달라지지 않습니다. $H$의 이름표를 $2$로 정하고 나머지 $k - 1$개의 잉여류에 남은 이름표 $k - 1$개를 붙이는 방법을 세는 것이므로 역시 $(k - 1)!$개입니다.
:::

:::check[$n = 1$일 때 $N_k = 1$은 이미 아는 어떤 사실인가?]
글자가 하나인 자유군은 $(\mathbb{Z}, +)$와 동형이고, 지표가 $k$인 부분군은 $k\mathbb{Z}$ 하나뿐이라는 사실입니다.
:::

:::check[추이적인 준동형이 $426$개이고 $k = 4$이면 부분군은 몇 개인가?]
(1)의 (ii)에 의해 부분군 하나에 $3! = 6$개씩 딸려 있으므로 $426 / 6 = 71$개입니다. (3)의 $n = 2$일 때의 $N_4$와 같습니다.
:::
