---
title: 단체 복합체
title_en: Abstract Simplicial Complex
aliases: [추상 단체 복합체, 단체, 꼭짓점 집합, p-단체, 복합체의 차원, 생성한 단체 복합체, 극대 단체, abstract simplicial complex, simplex, vertex set, p-simplex, dimension of a complex, maximal simplex]
kind: definition
field: algebraic-topology
msc: ["55U10"]
level: undergrad
summary: 단체 복합체는 정수의 유한집합 V 의 공집합이 아닌 부분집합들의 집합 K 로서, 원소의 공집합이 아닌 부분집합을 다시 원소로 갖고 V 의 모든 점 v 에서 {v} 를 원소로 갖는 것이다. 꼭짓점 집합, 원소가 p + 1 개인 단체 전체 K^{(p)}, 차원, 몇 개의 집합이 생성하는 단체 복합체를 정의하고, 꼭짓점 집합이 단체들의 합집합이라는 것과 단체에서 꼭짓점 하나를 빼도 단체라는 것을 보인다.
requires: [set, subset, empty-set-is-subset, set-operations, power-set, function, injective-surjective-bijective, finite-set, adding-or-removing-an-element, number-of-elements-is-unique, subset-of-finite-set, number-of-functions, image-of-finite-set, prime-number, well-ordering-principle, real-number-arithmetic, order-properties-of-reals, upper-bound-and-supremum, maximum-of-finite-set]
sources:
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1절, Definition 4.1.4, p.53; Definition 4.1.8 과 그 뒤 문단, Example 4.1.1, p.55"
    checked: original
    note: "출처의 Definition 4.1.8 은 추상 단체 복합체를 '공집합이 아닌 집합들의 모임 S 로서 원소 A 의 공집합이 아닌 부분집합이 모두 S 의 원소인 것'으로 정의하고, A 의 원소의 개수보다 하나 작은 수를 A 의 차원이라 한다. 모임이나 원소가 유한하다는 조건은 적지 않는다. 이 사이트는 꼭짓점을 정수의 유한집합에서 잡아 K 와 그 원소가 모두 유한하게 하고, 꼭짓점마다 {v} 가 원소라는 조건을 정의에 넣는다. 정의 바로 뒤 문단은 'in an abstract simplicial complex, any two simplices have to intersect in an edge' 라고 적는데, 공통 원소가 없는 두 단체 {1} 과 {2} 로 이루어진 복합체에서는 그렇지 않다. 같은 문단은 극대 단체(더 큰 단체에 들어 있지 않은 단체)를 정하고 그 모든 부분집합을 넣어 복합체를 만드는 방법을 적고, (5)는 이 방법을 진술하고 증명한다. 바로 뒤의 Example 4.1.1 도 극대 단체 몇 개를 적고 그 면을 모두 넣어 복합체를 만든다. Definition 4.1.4(p.53)는 ℝⁿ 안의 단체들로 이루어진 기하적 단체 복합체의 정의이다."
  - ref: joswig-computing-invariants
    loc: "Homology 절, Definitions 소절, invariants-body.tex:34–37"
    checked: original
    note: "출처는 유한 단체 복합체 Δ 의 k차원 단체 전체를 Δ^{(k)} 로 쓰고, 꼭짓점 집합을 [n] 으로 두어 k-단체를 v_0 < v_1 < … < v_k 인 집합 {v_0, …, v_k} 로 나타낸다. 이 사이트의 K^{(p)} 는 이 기호와 같은 뜻이고, 꼭짓점을 정수로 두는 것도 같은 발상이다."
  - ref: robins-algebraic-topology
    loc: "Simplicial complexes 소절, arxiv_version.tex:347; Simplicial homology groups 소절, 그림 fig:triangle 의 설명, :401"
    checked: original
    note: "출처는 집합 V 가 주어졌을 때 V 의 유한 부분집합들의 모임 𝒞 로서 원소 σ^k 의 모든 부분집합(faces)이 다시 𝒞 의 원소인 것을 추상 단체 복합체라 한다. '모든 부분집합'에 공집합을 빼라는 말은 적지 않는다. 이 사이트는 공집합을 단체로 보지 않는다. 그림의 설명(401)은 삼각형의 복합체가 2-단체 하나, 1-단체 셋, 꼭짓점 셋으로 이루어진다고 적는데, 이 항목의 예시 '삼각형 하나가 생성하는 복합체' 와 같은 대상이다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 출처의 부정 주장과 오류 지적을 원문으로 대조"
updated: 2026-12-17
---

:::statement
집합, 부분집합, 합집합과 차집합, 멱집합 $\mathscr{P}(V)$는 [[set]], [[subset]], [[set-operations|집합 연산]], [[power-set|멱집합]]의 것이다. 유한집합과 "원소를 $n$개 갖는다"는 [[finite-set]]의 것이고 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이다. 최댓값 $\max$는 [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 것이다.

**단체 복합체.** 집합 $K$가 **단체 복합체**(simplicial complex)인 것은 정확히 $\mathbb{Z}$의 유한 부분집합 $V$가 있어 다음 세 조건이 성립할 때이다.

- (i) $K \subseteq \mathscr{P}(V) - \{\emptyset\}$이다. 곧 $K$의 원소는 모두 $V$의 공집합이 아닌 부분집합이다.
- (ii) $\sigma \in K$이고 $\tau$가 $\sigma$의 공집합이 아닌 부분집합이면 $\tau \in K$이다.
- (iii) 모든 $v \in V$에서 $\{v\} \in K$이다.

이 사이트의 단체 복합체는 이 뜻의 것뿐이고, 줄여서 **복합체**라고도 한다. $K$의 원소를 $K$의 **단체**(simplex)라 한다. 공집합 $\emptyset$도 ($V = \emptyset$으로) 단체 복합체이고, 이것을 **빈 복합체**라 한다.

**꼭짓점과 p-단체.** 단체 복합체 $K$에 대하여
$$
V(K) = \{v \in \mathbb{Z} : \{v\} \in K\}
$$
를 $K$의 **꼭짓점 집합**(vertex set)이라 하고, 그 원소를 $K$의 **꼭짓점**(vertex)이라 한다. 정수 $p$에 대하여
$$
\begin{aligned}
K^{(p)} = \{\sigma \in K :{} & \sigma\text{는 원소를} \\
& p + 1\text{개 갖는다}\}
\end{aligned}
$$
로 두고, 그 원소를 $K$의 **$p$-단체**($p$-simplex)라 한다. $p$-단체 $\sigma$에 대하여 $p$를 $\sigma$의 **차원**이라 한다.

**복합체의 차원.** $K \ne \emptyset$이면 집합 $\{|\sigma| : \sigma \in K\}$의 최댓값에서 $1$을 뺀 정수를 $K$의 **차원**(dimension)이라 한다(이 최댓값이 있다는 것은 아래 (4)). 빈 복합체에는 차원을 정하지 않는다.

**생성하는 복합체.** $V$가 $\mathbb{Z}$의 유한 부분집합이고 $M \subseteq \mathscr{P}(V) - \{\emptyset\}$일 때, 어떤 $\sigma \in M$의 공집합이 아닌 부분집합인 집합 전체의 집합
$$
\begin{aligned}
\{\tau \in \mathscr{P}(V) :{} & \tau \ne \emptyset,\ \tau \subseteq \sigma\text{인} \\
& \sigma \in M\text{이 있다}\}
\end{aligned}
$$
을 $M$이 **생성하는 단체 복합체**라 한다(이것이 단체 복합체라는 것은 아래 (5)). 단체 복합체 $K$의 단체 $\sigma$가 **극대 단체**(maximal simplex)인 것은 정확히 $\tau \in K$이고 $\sigma \subseteq \tau$이면 $\tau = \sigma$일 때이다.

다음이 성립한다. 아래에서 $K$는 단체 복합체이다.

1. (꼭짓점 집합) 정의의 $V$는 $K$로 정해지고 $V = V(K)$이다. 또
   $$
   \begin{aligned}
   V(K) = \{v \in{} & \mathbb{Z} : v \in \sigma\text{인} \\
   & \sigma \in K\text{가 있다}\}
   \end{aligned}
   $$
   이다. 따라서 $V(K)$는 $\mathbb{Z}$의 유한 부분집합이고, $K \subseteq \mathscr{P}(V(K)) - \{\emptyset\}$이며, $K$는 유한집합이고, $K$의 모든 단체 $\sigma$는 $\sigma \subseteq V(K)$인 유한집합으로서 $1 \le |\sigma| \le |V(K)|$이다. $K = \emptyset$인 것은 정확히 $V(K) = \emptyset$일 때이다.
2. ($p$-단체) $K$의 모든 단체 $\sigma$는 정확히 하나의 정수 $p$에 대하여 $p$-단체이고, 그 $p$는 $|\sigma| - 1 \ge 0$이다. 모든 정수 $p$에서 $K^{(p)}$는 $K$의 부분집합인 유한집합이고, $p < 0$이거나 $p \ge |V(K)|$이면 $K^{(p)} = \emptyset$이다. $K^{(0)} = \{\{v\} : v \in V(K)\}$이고, $v$에 $\{v\}$를 대응시키는 함수 $V(K) \to K^{(0)}$는 전단사이다.
3. (꼭짓점 빼기) $p \ge 1$이고 $\sigma \in K^{(p)}$이며 $v \in \sigma$이면 $\sigma - \{v\} \in K^{(p-1)}$이다. 또 $\sigma \in K$이고 $v \in \sigma$이면 $\{v\} \in K^{(0)}$이고 $v \in V(K)$이다.
4. (차원) $K \ne \emptyset$이면 $\{|\sigma| : \sigma \in K\}$는 공집합이 아닌 유한집합이고 최댓값을 갖는다. $K$의 차원을 $d$라 하면 $0 \le d \le |V(K)| - 1$이고, $K^{(d)} \ne \emptyset$이며, $p > d$인 모든 정수 $p$에서 $K^{(p)} = \emptyset$이다. $q \ge 0$이 정수이면, $d \le q$인 것은 정확히 $p > q$인 모든 정수 $p$에서 $K^{(p)} = \emptyset$일 때이다.
5. (생성하는 복합체와 극대 단체) $V$가 $\mathbb{Z}$의 유한 부분집합이고 $M \subseteq \mathscr{P}(V) - \{\emptyset\}$이라 하고, $M$이 생성하는 단체 복합체를 $L$이라 하자.
   - (i) $L$은 단체 복합체이고 $M \subseteq L$이며, $V(L) = \{v \in \mathbb{Z} : v \in \sigma\text{인 } \sigma \in M\text{이 있다}\}$이다.
   - (ii) 단체 복합체 $L'$이 $M \subseteq L'$이면 $L \subseteq L'$이다.
   - (iii) $K$의 모든 단체는 어떤 극대 단체의 부분집합이다. 따라서 $K$는 자기 자신이 생성하는 단체 복합체이고, $K$의 극대 단체 전체의 집합이 생성하는 단체 복합체이기도 하다.
:::

:::english
Sets, subsets, unions and differences, and the power set $\mathscr{P}(V)$ are as in the entries on sets, subsets, set operations and power sets. Finite sets and "has $n$ elements" are as in the entry on finite sets, and the number of elements $|A|$ is as in the entry on the uniqueness of the number of elements. The maximum $\max$ is as in the entry on the maximum and minimum of a finite set.

**Simplicial complexes.** A set $K$ is a **simplicial complex** exactly when there is a finite subset $V$ of $\mathbb{Z}$ such that the following three conditions hold.

- (i) $K \subseteq \mathscr{P}(V) - \{\emptyset\}$; that is, every element of $K$ is a nonempty subset of $V$.
- (ii) If $\sigma \in K$ and $\tau$ is a nonempty subset of $\sigma$, then $\tau \in K$.
- (iii) $\{v\} \in K$ for all $v \in V$.

On this site simplicial complexes are only those in this sense, also called **complexes** for short. The elements of $K$ are called the **simplices** of $K$. The empty set $\emptyset$ is also a simplicial complex (with $V = \emptyset$), called the **empty complex**.

**Vertices and p-simplices.** For a simplicial complex $K$, the set
$$
V(K) = \{v \in \mathbb{Z} : \{v\} \in K\}
$$
is called the **vertex set** of $K$, and its elements are called the **vertices** of $K$. For an integer $p$ put
$$
\begin{aligned}
K^{(p)} = \{\sigma \in K :{} & \sigma\text{ has} \\
& p + 1\text{ elements}\};
\end{aligned}
$$
its elements are called the **$p$-simplices** of $K$. For a $p$-simplex $\sigma$, the number $p$ is called the **dimension** of $\sigma$.

**Dimension of a complex.** If $K \ne \emptyset$, the integer obtained by subtracting $1$ from the maximum of the set $\{|\sigma| : \sigma \in K\}$ is called the **dimension** of $K$ (that this maximum exists is (4) below). No dimension is assigned to the empty complex.

**Generated complexes.** If $V$ is a finite subset of $\mathbb{Z}$ and $M \subseteq \mathscr{P}(V) - \{\emptyset\}$, the set
$$
\begin{aligned}
\{\tau \in \mathscr{P}(V) :{} & \tau \ne \emptyset,\ \tau \subseteq \sigma \\
& \text{for some } \sigma \in M\}
\end{aligned}
$$
of all nonempty subsets of elements of $M$ is called the **simplicial complex generated by** $M$ (that it is a simplicial complex is (5) below). A simplex $\sigma$ of a simplicial complex $K$ is a **maximal simplex** exactly when $\tau \in K$ and $\sigma \subseteq \tau$ imply $\tau = \sigma$.

The following hold, where $K$ is a simplicial complex.

1. (Vertex set) The $V$ in the definition is determined by $K$, and $V = V(K)$. Moreover
   $$
   \begin{aligned}
   V(K) = \{v \in \mathbb{Z} :{} & v \in \sigma\text{ for} \\
   & \text{some } \sigma \in K\}.
   \end{aligned}
   $$
   Hence $V(K)$ is a finite subset of $\mathbb{Z}$, $K \subseteq \mathscr{P}(V(K)) - \{\emptyset\}$, $K$ is a finite set, and every simplex $\sigma$ of $K$ is a finite set with $\sigma \subseteq V(K)$ and $1 \le |\sigma| \le |V(K)|$. $K = \emptyset$ exactly when $V(K) = \emptyset$.
2. ($p$-simplices) Every simplex $\sigma$ of $K$ is a $p$-simplex for exactly one integer $p$, namely $p = |\sigma| - 1 \ge 0$. For every integer $p$, $K^{(p)}$ is a finite subset of $K$, and $K^{(p)} = \emptyset$ if $p < 0$ or $p \ge |V(K)|$. $K^{(0)} = \{\{v\} : v \in V(K)\}$, and the function $V(K) \to K^{(0)}$ sending $v$ to $\{v\}$ is a bijection.
3. (Removing a vertex) If $p \ge 1$, $\sigma \in K^{(p)}$ and $v \in \sigma$, then $\sigma - \{v\} \in K^{(p-1)}$. Moreover, if $\sigma \in K$ and $v \in \sigma$, then $\{v\} \in K^{(0)}$ and $v \in V(K)$.
4. (Dimension) If $K \ne \emptyset$, then $\{|\sigma| : \sigma \in K\}$ is a nonempty finite set and has a maximum. If $d$ is the dimension of $K$, then $0 \le d \le |V(K)| - 1$, $K^{(d)} \ne \emptyset$, and $K^{(p)} = \emptyset$ for every integer $p > d$. For an integer $q \ge 0$, $d \le q$ exactly when $K^{(p)} = \emptyset$ for every integer $p > q$.
5. (Generated complexes and maximal simplices) Let $V$ be a finite subset of $\mathbb{Z}$, $M \subseteq \mathscr{P}(V) - \{\emptyset\}$, and let $L$ be the simplicial complex generated by $M$.
   - (i) $L$ is a simplicial complex, $M \subseteq L$, and $V(L) = \{v \in \mathbb{Z} : v \in \sigma\text{ for some } \sigma \in M\}$.
   - (ii) If a simplicial complex $L'$ satisfies $M \subseteq L'$, then $L \subseteq L'$.
   - (iii) Every simplex of $K$ is a subset of some maximal simplex. Hence $K$ is the simplicial complex generated by itself, and also the simplicial complex generated by the set of all its maximal simplices.
:::

## 직관

삼각형 하나를 종이에 그리면 꼭짓점 셋, 변 셋, 속이 찬 삼각형 하나가 보입니다. 꼭짓점에 정수 이름 $1$, $2$, $3$을 붙이면 변은 양 끝의 집합 $\{1, 2\}$, $\{2, 3\}$, $\{1, 3\}$으로, 속 찬 삼각형은 $\{1, 2, 3\}$으로, 꼭짓점은 $\{1\}$, $\{2\}$, $\{3\}$으로 적을 수 있습니다. 단체 복합체는 이렇게 도형을 "어느 꼭짓점들이 한 조각을 이루는가"의 목록으로만 기록한 것입니다. 원소가 $p + 1$개인 단체가 $p$차원 조각이어서, $0$-단체는 점, $1$-단체는 선분, $2$-단체는 삼각형, $3$-단체는 사면체에 해당합니다.

조건 (ii)는 "조각이 있으면 그 조각의 가장자리 조각도 모두 있다"는 것입니다. 삼각형 $\{1, 2, 3\}$을 넣었으면 변 $\{1, 2\}$와 꼭짓점 $\{1\}$도 넣어야 합니다. 조건 (iii)은 $V$에 이름만 있고 어느 조각에도 쓰이지 않는 점을 막지 않습니다. 그런 점 $v$는 $\{v\}$라는 홀로 떨어진 점으로 복합체에 들어갑니다. 그래서 꼭짓점 집합은 $\{v\}$가 단체인 $v$ 전체이면서 단체들의 합집합이기도 합니다((1)).

이 강의는 꼭짓점을 늘 정수로 둡니다. 정수에는 크기 순서가 있어서 뒤 항목에서 단체의 꼭짓점을 작은 것부터 늘어놓는 표준 순서를 쓸 수 있기 때문입니다. 복합체는 그림이 아니라 집합의 집합이므로, 같은 복합체를 평면에 어떻게 그리든 기록은 같습니다. 그림과 복합체를 잇는 것은 기하적 실현이라는 다른 개념의 몫입니다.

## 증명

:::idea
(1)은 조건 (i)과 (iii)을 서로 맞대는 것이고, (2)–(4)는 단체가 공집합이 아닌 $V(K)$의 부분집합이라는 것에서 원소의 개수를 따지는 것이다. (5)는 조건 (ii)를 확인하고, 극대 단체는 크기가 가장 큰 상위 단체를 잡아 얻는다.
:::

:::hint
$V = V(K)$를 보이려면 $v \in V$이면 (iii)에 의해 $\{v\} \in K$이고, $\{v\} \in K$이면 (i)에 의해 $\{v\} \subseteq V$라는 두 방향을 쓰면 됩니다.
:::

:::hint
(5)의 (iii)에서 $\sigma \in K$를 품는 단체들의 원소의 개수 가운데 가장 큰 것을 갖는 단체 $\tau$를 잡으면, $\tau$를 품는 단체 $\tau'$은 $|\tau'| \le |\tau|$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 2에 의해 $\tau' = \tau$입니다.
:::

:::proof
**(1)의 증명.** $V$를 정의의 조건 (i)–(iii)을 만족하는 $\mathbb{Z}$의 유한 부분집합이라 하자. $v \in V$이면 (iii)에 의해 $\{v\} \in K$이므로 $v \in V(K)$이다. 거꾸로 $v \in V(K)$이면 $\{v\} \in K$이고 (i)에 의해 $\{v\} \subseteq V$이므로 $v \in V$이다. 따라서 $V = V(K)$이고, 조건을 만족하는 $V$는 $K$로 정해진다.

$W = \{v \in \mathbb{Z} : v \in \sigma\text{인 } \sigma \in K\text{가 있다}\}$로 두자. $v \in V(K)$이면 $v \in \{v\} \in K$이므로 $v \in W$이다. $v \in W$이면 $v \in \sigma \in K$인 $\sigma$가 있고 (i)에 의해 $\sigma \subseteq V = V(K)$이므로 $v \in V(K)$이다. 따라서 $V(K) = W$이다.

$V(K) = V$는 유한집합이다. [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (5)의 (ii)에 의해 $\mathscr{P}(V)$는 유한집합이고, $K \subseteq \mathscr{P}(V)$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 $K$는 유한집합이다. $\sigma \in K$이면 $\sigma \subseteq V$이므로 같은 1에 의해 $\sigma$는 유한집합이고 $|\sigma| \le |V|$이다. $\sigma \ne \emptyset$이므로 [[finite-set]]의 (F2)에 의해 $|\sigma| \ne 0$이고, $|\sigma| \ge 0$이므로 $|\sigma| \ge 1$이다.

$K = \emptyset$이면 $\{v\} \in K$인 $v$가 없으므로 $V(K) = \emptyset$이다. $V(K) = \emptyset$이면 $K \subseteq \mathscr{P}(\emptyset) - \{\emptyset\}$이고 $\mathscr{P}(\emptyset) = \{\emptyset\}$이므로 $K = \emptyset$이다.

**(2)의 증명.** $\sigma \in K$이면 (1)에 의해 $\sigma$는 원소를 $|\sigma|$개 갖고, $p = |\sigma| - 1$에 대하여 $\sigma \in K^{(p)}$이다. $\sigma \in K^{(p)}$이고 $\sigma \in K^{(p')}$이면 $\sigma$는 원소를 $p + 1$개와 $p' + 1$개 가지므로 [[number-of-elements-is-unique]]에 의해 $p + 1 = p' + 1$, 곧 $p = p'$이다. (1)에 의해 $p = |\sigma| - 1 \ge 0$이다.

$K^{(p)}$는 정의에 의해 $K$의 부분집합이므로 유한집합이다. $p < 0$이면 $p + 1 \le 0$이고, (1)에 의해 모든 단체는 원소를 $1$개 이상 가지므로 $K^{(p)} = \emptyset$이다. $p \ge |V(K)|$이면 $p + 1 > |V(K)|$이고, (1)에 의해 모든 단체는 원소를 $|V(K)|$개 이하로 가지므로 $K^{(p)} = \emptyset$이다.

$\sigma \in K^{(0)}$이면 $\sigma$는 원소를 $1$개 가지므로 $\sigma = \{v\}$인 $v$가 있고(전단사 $\{1\} \to \sigma$의 $1$에서의 값을 $v$로 두면 된다), $\{v\} \in K$이므로 $v \in V(K)$이다. 거꾸로 $v \in V(K)$이면 $\{v\} \in K$이고 $\{v\}$는 원소를 $1$개 가지므로 $\{v\} \in K^{(0)}$이다. 따라서 $K^{(0)} = \{\{v\} : v \in V(K)\}$이고 $v$에 $\{v\}$를 대응시키는 함수는 전사이다. $\{v\} = \{w\}$이면 $v \in \{w\}$이므로 $v = w$이고, 따라서 이 함수는 단사이다.

**(3)의 증명.** $\sigma$는 원소를 $(p - 1) + 1 + 1$개 갖고 $v \in \sigma$이므로 [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (b)에 의해 $\sigma - \{v\}$는 원소를 $p$개 갖는다. $p \ge 1$이므로 $\sigma - \{v\} \ne \emptyset$이고, $\sigma - \{v\} \subseteq \sigma$이므로 조건 (ii)에 의해 $\sigma - \{v\} \in K$이다. 원소의 개수가 $(p - 1) + 1$이므로 $\sigma - \{v\} \in K^{(p-1)}$이다. 둘째 문장은 $\{v\}$가 $\sigma$의 공집합이 아닌 부분집합이므로 조건 (ii)와 (2)에서 나온다.

**(4)의 증명.** $N = \{|\sigma| : \sigma \in K\}$는 $\sigma$에 $|\sigma|$를 대응시키는 함수의 상이므로 [[image-of-finite-set|유한집합의 상]]에 의해 유한집합이고, $K \ne \emptyset$이므로 공집합이 아니다. 정수는 실수이므로 [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)에 의해 $N$은 최댓값 $m$을 갖는다. $d = m - 1$로 두자. $m \in N$이므로 $|\sigma| = m$인 단체가 있어 $K^{(d)} \ne \emptyset$이다. (1)에 의해 $1 \le m \le |V(K)|$이므로 $0 \le d \le |V(K)| - 1$이다. $p > d$이고 $\sigma \in K^{(p)}$이면 $|\sigma| = p + 1 > d + 1 = m$이 되어 $m$이 최댓값이라는 데 어긋나므로 $K^{(p)} = \emptyset$이다.

$q \ge 0$이라 하자. $d \le q$이면 $p > q$인 $p$는 $p > d$이므로 $K^{(p)} = \emptyset$이다. 거꾸로 $p > q$인 모든 $p$에서 $K^{(p)} = \emptyset$이면, $K^{(d)} \ne \emptyset$이므로 $d > q$일 수 없고 $d \le q$이다.

**(5)의 증명.** (i) $L$의 원소는 정의에 의해 $V$의 공집합이 아닌 부분집합이다. $\tau \in L$이고 $\rho$가 $\tau$의 공집합이 아닌 부분집합이면, $\tau \subseteq \sigma$인 $\sigma \in M$이 있고 $\rho \subseteq \sigma$이므로 $\rho \in L$이다. 따라서 $L$은 $V$를 대신해 $W = \{v \in \mathbb{Z} : v \in \sigma\text{인 } \sigma \in M\text{이 있다}\}$를 쓰면 정의의 세 조건을 만족한다. 실제로 $W \subseteq V$이므로 $W$는 유한집합이고, $\tau \in L$이면 $\tau \subseteq \sigma \in M$이므로 $\tau \subseteq W$이며, $v \in W$이면 $v \in \sigma \in M$인 $\sigma$가 있어 $\{v\} \subseteq \sigma$이므로 $\{v\} \in L$이다. 따라서 $L$은 단체 복합체이고 (1)에 의해 $V(L) = W$이다. $\sigma \in M$이면 $\sigma$ 자신이 $\sigma$의 공집합이 아닌 부분집합이므로 $\sigma \in L$이다.

(ii) $\tau \in L$이면 $\tau \subseteq \sigma$인 $\sigma \in M \subseteq L'$이 있고, $L'$의 조건 (ii)에 의해 $\tau \in L'$이다.

(iii) $\sigma \in K$라 하자. $A = \{|\tau| : \tau \in K,\ \sigma \subseteq \tau\}$는 $|\sigma|$를 원소로 가지므로 공집합이 아니고, $N$의 부분집합이므로 유한집합이다. 그 최댓값을 $m'$이라 하고 $|\tau| = m'$, $\sigma \subseteq \tau$인 $\tau \in K$를 잡는다. $\tau' \in K$이고 $\tau \subseteq \tau'$이면 $\sigma \subseteq \tau'$이므로 $|\tau'| \in A$이고 $|\tau'| \le m' = |\tau|$이다. $\tau \ne \tau'$이었다면 [[subset-of-finite-set|유한집합의 부분집합]]의 2에 의해 $|\tau| < |\tau'|$이어야 하므로 $\tau' = \tau$이다. 따라서 $\tau$는 $\sigma$를 품는 극대 단체이다.

$K$의 단체 전체 $K$ 자신과 극대 단체 전체의 집합 $M_0$은 둘 다 $\mathscr{P}(V(K)) - \{\emptyset\}$의 부분집합이다. $K$가 생성하는 복합체는 조건 (ii)에 의해 $K$에 들어가고 (i)에 의해 $K$를 품으므로 $K$이다. $M_0 \subseteq K$이므로 (ii)에 의해 $M_0$이 생성하는 복합체는 $K$에 들어가고, 방금 본 것처럼 $K$의 모든 단체는 $M_0$의 원소의 부분집합이므로 그 복합체에 속한다.
:::

## 예시와 반례

:::example[꺾인 선과 홀로 떨어진 점]
$K = \{\{1\}, \{2\}, \{3\}, \{5\}, \{1, 2\}, \{2, 3\}\}$은 $V = \{1, 2, 3, 5\}$로 정의의 세 조건을 만족합니다. 꼭짓점 집합은 $V(K) = \{1, 2, 3, 5\}$이고, $K^{(0)} = \{\{1\}, \{2\}, \{3\}, \{5\}\}$, $K^{(1)} = \{\{1, 2\}, \{2, 3\}\}$이며, $p \ge 2$에서 $K^{(p)} = \emptyset$이므로 $K$의 차원은 $1$입니다. 그림으로는 $1$–$2$–$3$으로 꺾인 선 하나와 홀로 떨어진 점 $5$입니다. 극대 단체는 $\{1, 2\}$, $\{2, 3\}$, $\{5\}$이고, (5)의 (iii)에 의해 $K$는 이 셋이 생성하는 복합체입니다. 점 $5$를 극대 단체 목록에서 빼면 생성되는 복합체에서 $5$가 사라집니다.
:::

:::example[삼각형 하나가 생성하는 복합체]
$M = \{\{0, 1, 2\}\}$가 생성하는 복합체는 $\{0, 1, 2\}$의 공집합이 아닌 부분집합 일곱 개
$$
\begin{aligned}
&\{0\}, \{1\}, \{2\}, \{0, 1\}, \\
&\{0, 2\}, \{1, 2\}, \{0, 1, 2\}
\end{aligned}
$$
로 이루어지고 차원은 $2$입니다. 여기서 $|K^{(0)}| = 3$, $|K^{(1)}| = 3$, $|K^{(2)}| = 1$입니다.
:::

:::counterexample[가장자리가 빠진 집합]
$\{\{1\}, \{1, 2\}\}$는 단체 복합체가 아닙니다. 단체 $\{1, 2\}$의 공집합이 아닌 부분집합 $\{2\}$가 들어 있지 않아 조건 (ii)를 어기기 때문입니다. $\{\emptyset, \{1\}\}$도 단체 복합체가 아닙니다. 공집합은 조건 (i)에 의해 단체가 될 수 없습니다.
:::

## 확인 질문

:::check[$K = \{\{-1\}, \{4\}, \{-1, 4\}\}$의 꼭짓점 집합과 $K^{(1)}$, $K^{(3)}$은 무엇인가?]
$V(K) = \{-1, 4\}$, $K^{(1)} = \{\{-1, 4\}\}$, $K^{(3)} = \emptyset$입니다. 꼭짓점은 음의 정수여도 됩니다. (2)에 의해 $p \ge |V(K)| = 2$이면 $K^{(p)} = \emptyset$입니다.
:::

:::check[빈 복합체 $\emptyset$에서 $V(\emptyset)$와 $\emptyset^{(0)}$은 무엇인가?]
둘 다 공집합입니다. $\{v\} \in \emptyset$인 $v$가 없으므로 $V(\emptyset) = \emptyset$이고, $\emptyset^{(0)}$은 $\emptyset$의 부분집합이므로 공집합입니다. 빈 복합체에는 차원을 정하지 않습니다.
:::
