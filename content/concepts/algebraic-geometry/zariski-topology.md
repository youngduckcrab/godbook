---
title: 자리스키 위상
title_en: The Zariski Topology
aliases: [자리스키 위상, 자리스키 닫힌집합, 자리스키 폐포, 주열린집합, Zariski topology, Zariski closed set, Zariski closure, principal open set, distinguished open set]
kind: definition
field: algebraic-geometry
msc: ["14A10", "54A05"]
level: undergrad
summary: 다항식의 공통 영점으로 나타나는 집합을 닫힌집합으로 하는 kⁿ 의 위상이다. 폐포를 소멸 아이디얼로 나타내고, 다항식 하나가 0 이 아닌 점의 집합들이 기저임을 보이고, 모든 부분집합이 콤팩트이며 무한체 위에서는 하우스도르프가 아님을 보인다.
requires: [family-of-sets, de-morgan-laws-sets, finite-set, function, image-and-preimage, field, ideal, ideal-generated-by-finitely-many-elements, polynomial-ring-in-several-variables, substitution-in-several-variables, properties-of-polynomial-rings-in-several-variables, algebraic-set, vanishing-ideal, maximal-condition-on-submodules, hilbert-basis-theorem-for-the-maximal-condition, topological-space, topology-examples, closed-set, neighborhood, interior-and-closure, basis-of-a-given-topology, subspace-topology, hausdorff-space, compact-space, continuous-map, continuity-criteria, number-of-functions]
sources:
  - ref: borisov-adventures-algebraic-geometry
    loc: "2절 Algebraic subsets of Cⁿ and Hilbert's Nullstellensatz, Z(S) 의 성질의 목록과 Examples 와 Definition 2.4 및 그 뒤 문단 (p.5), Exercise 2 (p.7)"
    checked: original
    note: "출처의 바탕 체는 복소수체이다. Definition 2.4 는 Z(I) 꼴의 집합을 닫힌집합으로 하여 위상을 정하고, 그 뒤 문단이 유한 합집합과 임의의 교집합도 이 꼴이라는 것을 까닭으로 든다. 이 항목의 (1)이다. n = 1 에서 닫힌 진부분집합이 정확히 유한집합이라는 것((5))과 하우스도르프가 아니라는 것((6))도 그 문단에 있다. Exercise 2 는 Z(I(V)) 가 V 의 폐포임을 보이라는 문제이고 (2)가 그것이다. (2)의 앞 문장의 바탕이 되는, 한 점이 일차식 n 개의 공통 영점이라는 것은 p.5 의 Examples 에 있다."
  - ref: chen-napkin
    loc: "Affine varieties as ringed spaces 장: The Zariski topology on 𝔸ⁿ 절의 정의와 𝔸¹ 의 예 (tex/alg-geom/zariski.tex:63–94), The Zariski topology on affine varieties 절의 정의와 예, 명제와 바로 뒤의 물음 (199–244), A few harder problems to think about 절의 첫째와 둘째 문제 (547–562); Affine varieties 장, 𝔸¹ 의 다양체와 합집합, 교집합의 정리 (tex/alg-geom/affine-var.tex:250–284)"
    checked: original
    note: "출처의 바탕 체는 복소수체이다. 출처는 대수적 집합 V 안에서 D(f) 를 정하고 distinguished open set 이라 부른다. D(fg) = D(f) ∩ D(g) 는 그 명제에 있고, 𝔸ⁿ 이 하우스도르프가 아니라는 것과 대수적 집합이 콤팩트라는 것은 증명 없이 문제로 낸다. '원점을 뺀 평면'은 출처의 D(x) ∪ D(y) 의 예이다. 이 항목은 콤팩트를 kⁿ 의 모든 부분집합에 대하여 보인다. 확인 질문 'k² 에서 D(X) ∩ D(Y) 를 주열린집합 하나로 쓰면?'은 그 명제 뒤의 물음과 같다. (1)의 합집합과 교집합은 Affine varieties 장의 정리이고, 출처는 증명을 독자에게 맡긴다. 같은 장은 {0, 1, 2, …} 이 𝔸¹ 의 affine variety 가 아니라고 적는데, 예 '정수점의 폐포'가 같은 생각이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$가 [[field|체]]이고 $n$이 $0$ 이상인 정수이며 $P = k[X_1, \dots, X_n]$이 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이라 하자. 점의 집합 $k^n$과 대입한 값 $f(a)$는 [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 것이고, 공통 영점 $\mathbf{Z}(S)$와 대수적 집합은 [[algebraic-set|대수적 집합]], 소멸 아이디얼 $\operatorname{Van}(W)$는 [[vanishing-ideal|점집합의 소멸 아이디얼]]의 것이다. 폐포 $\overline{W}$는 [[interior-and-closure]]의 것이다.

**자리스키 위상.** $k^n - W$($W$는 대수적 집합) 꼴인 $k^n$의 부분집합 전체의 집합족을 $k^n$ 위의 **자리스키 위상**(Zariski topology)이라 한다. 아래 (1)에 의해 이것은 $k^n$ 위의 위상이다. 대수적 집합을 다룰 때 $k^n$에는 따로 밝히지 않으면 이 위상을, $k^n$의 부분집합에는 그 [[subspace-topology|부분공간 위상]]을 준다. $k$가 $\mathbb{R}$이나 $\mathbb{C}$이고 $n \ge 1$이면 거리로 정한 보통 위상과는 다른 위상이다.

**주열린집합.** $f \in P$에 대하여
$$
D(f) = \{a \in k^n : f(a) \ne 0\}
$$
으로 쓰고 $f$의 **주열린집합**(principal open set)이라 한다.

다음이 성립한다. 아래에서 $V, W \subseteq k^n$이고 $f, g \in P$이다.

1. (닫힌집합) 자리스키 위상은 $k^n$ 위의 위상이고, $W$가 닫힌집합인 것은 정확히 $W$가 대수적 집합일 때이다. $V$에서 닫힌집합은 정확히 $V \cap \mathbf{Z}(I)$($I$는 $P$의 아이디얼) 꼴인 집합이다. $V$가 대수적 집합이면 $V$에서 닫힌집합은 정확히 $V$에 포함되는 대수적 집합이다.
2. (점과 폐포) $k^n$의 유한 부분집합은 닫힌집합이다. $\overline{W} = \mathbf{Z}(\operatorname{Van}(W))$이고 $\operatorname{Van}(\overline{W}) = \operatorname{Van}(W)$이다.
3. (주열린집합) $D(f) = k^n - \mathbf{Z}(f)$는 열린집합이고 $D(0) = \emptyset$, $D(1) = k^n$, $D(fg) = D(f) \cap D(g)$이다. $f_1, \dots, f_s \in P$($s \ge 0$)이면
   $$
   \begin{aligned}
   &k^n - \mathbf{Z}(f_1, \dots, f_s) \\
   &\quad = D(f_1) \cup \cdots \cup D(f_s)
   \end{aligned}
   $$
   이다. 따라서 $k^n$의 열린집합은 모두 유한 개의 주열린집합의 합집합이다. 주열린집합 전체는 자리스키 위상의 기저이고, $D(f) \cap V$($f \in P$) 꼴인 집합 전체는 $V$의 부분공간 위상의 기저이다.
4. (콤팩트) $k^n$의 모든 부분집합은 [[compact-space|콤팩트 부분집합]]이다.
5. (부정원이 없거나 하나일 때) $k^0$은 점 하나로 된 공간이다. $k^1$의 자리스키 위상은 [[hausdorff-space]]의 (5)의 여유한 위상이다. 곧 $k^1$의 열린집합은 정확히 공집합과, 유한집합의 여집합이다.
6. (두 열린집합의 만남) $k$가 [[finite-set|무한집합]]이면 $k^n$의 공집합이 아닌 두 열린집합은 만난다. 이때 $n \ge 1$이면 $k^n$은 하우스도르프 공간이 아니다. $k$가 유한집합이면 $k^n$의 자리스키 위상은 이산위상이다.
7. (다항식은 연속이다) $m \ge 0$이고 $g_1, \dots, g_m \in P$이면, $a$를 $(g_1(a), \dots, g_m(a))$로 보내는 함수 $k^n \to k^m$은 두 자리스키 위상에 관하여 연속이다. 특히 $f \in P$이면 $a$를 $f(a)$로 보내는 함수 $k^n \to k^1$은 연속이다.
:::

:::english
Let $k$ be a field, let $n$ be an integer with $n \ge 0$, and let $P = k[X_1, \dots, X_n]$ be the polynomial ring in several variables. The set of points $k^n$ and the value $f(a)$ are those of the item on substitution in several variables; the set of common zeros $\mathbf{Z}(S)$ and algebraic sets are those of the item on algebraic sets, and the vanishing ideal $\operatorname{Van}(W)$ is that of the item on the vanishing ideal. The closure $\overline{W}$ is that of the item on interior and closure.

**The Zariski topology.** The family of all subsets of $k^n$ of the form $k^n - W$ with $W$ an algebraic set is called the **Zariski topology** on $k^n$. By (1) below it is a topology on $k^n$. When dealing with algebraic sets we give $k^n$ this topology unless stated otherwise, and we give subsets of $k^n$ its subspace topology. When $k$ is $\mathbb{R}$ or $\mathbb{C}$ and $n \ge 1$, it differs from the usual topology given by the distance.

**Principal open sets.** For $f \in P$ we write
$$
D(f) = \{a \in k^n : f(a) \ne 0\}
$$
and call it the **principal open set** of $f$.

The following hold. Below, $V, W \subseteq k^n$ and $f, g \in P$.

1. (Closed sets) The Zariski topology is a topology on $k^n$, and $W$ is closed if and only if $W$ is an algebraic set. The closed sets in $V$ are exactly the sets of the form $V \cap \mathbf{Z}(I)$ with $I$ an ideal of $P$. If $V$ is an algebraic set, the closed sets in $V$ are exactly the algebraic sets contained in $V$.
2. (Points and closures) Finite subsets of $k^n$ are closed. We have $\overline{W} = \mathbf{Z}(\operatorname{Van}(W))$ and $\operatorname{Van}(\overline{W}) = \operatorname{Van}(W)$.
3. (Principal open sets) $D(f) = k^n - \mathbf{Z}(f)$ is open, and $D(0) = \emptyset$, $D(1) = k^n$, $D(fg) = D(f) \cap D(g)$. If $f_1, \dots, f_s \in P$ with $s \ge 0$, then
   $$
   \begin{aligned}
   &k^n - \mathbf{Z}(f_1, \dots, f_s) \\
   &\quad = D(f_1) \cup \cdots \cup D(f_s).
   \end{aligned}
   $$
   Hence every open subset of $k^n$ is a union of finitely many principal open sets. The principal open sets form a basis for the Zariski topology, and the sets $D(f) \cap V$ with $f \in P$ form a basis for the subspace topology on $V$.
4. (Compactness) Every subset of $k^n$ is a compact subset.
5. (No indeterminate or one) $k^0$ is a space with one point. The Zariski topology on $k^1$ is the cofinite topology; that is, the open subsets of $k^1$ are exactly the empty set and the complements of finite sets.
6. (Two open sets meet) If $k$ is infinite, any two nonempty open subsets of $k^n$ meet. In that case, if $n \ge 1$, then $k^n$ is not a Hausdorff space. If $k$ is finite, the Zariski topology on $k^n$ is the discrete topology.
7. (Polynomials are continuous) If $m \ge 0$ and $g_1, \dots, g_m \in P$, the function $k^n \to k^m$ sending $a$ to $(g_1(a), \dots, g_m(a))$ is continuous for the two Zariski topologies. In particular, for $f \in P$ the function $k^n \to k^1$ sending $a$ to $f(a)$ is continuous.
:::

## 직관

위상은 어떤 집합을 닫힌집합으로 볼지 정하는 일입니다. 거리로 정한 위상에서는 한없이 가까이 가는 점들의 끝점을 품는 집합이 닫힌집합입니다. 아무 체에는 거리가 없지만 다항식은 있습니다. 그래서 다항식의 등식으로 적을 수 있는 집합만 닫힌집합이라고 부르기로 합니다.

체로 거르는 일에 빗대면, 닫힌집합 $\mathbf{Z}(S)$는 $S$의 식이라는 구멍을 모두 통과한 점들입니다. $W$의 폐포는 $W$의 점이 모두 통과하는 구멍을 전부 모아 놓고, 그 구멍을 다 통과하는 점을 모은 것입니다. 그 구멍 전부가 $\operatorname{Van}(W)$이므로 (2)의 등식이 나옵니다.

무한체 위에서는 닫힌집합이 적습니다. $0$이 아닌 다항식의 영점은 $k^n$ 전체가 될 수 없고, $k^1$에서는 유한 개뿐입니다. 뒤집어 말하면 공집합이 아닌 열린집합은 아주 커서 둘을 어떻게 잡아도 겹칩니다. 그래서 두 점을 겹치지 않는 근방으로 떼어 놓을 수 없습니다. (4)의 콤팩트도 같은 까닭에서 쉽게 성립합니다. 열린집합의 여집합이 유한 개의 식으로 정해지기 때문입니다.

## 성질의 증명

:::proof
**1의 증명.** 자리스키 위상을 $\mathcal{T}$로 쓰고 [[topological-space]]의 조건 (i)–(iii)을 확인한다. $k^n - (k^n - W) = W$이므로([[closed-set]]의 (5)의 첫 문장은 위상과 관계없는 등식이다) $U \in \mathcal{T}$인 것은 정확히 $k^n - U$가 대수적 집합일 때이다.

(i) $\emptyset$과 $k^n$은 대수적 집합이므로([[algebraic-set|대수적 집합]]의 (4)) 그 여집합 $k^n$과 $\emptyset$은 $\mathcal{T}$에 속한다.

(ii) $\mathcal{U} \subseteq \mathcal{T}$라 하고 $\mathcal{A} = \{k^n - U : U \in \mathcal{U}\}$로 두자. $\mathcal{A}$의 원소 $A$는 대수적 집합이므로 $A = \mathbf{Z}(\operatorname{Van}(A))$이다([[vanishing-ideal|점집합의 소멸 아이디얼]]의 (3)). $S$를 $\operatorname{Van}(A)$($A \in \mathcal{A}$)들의 합집합이라 하면, $a \in \mathbf{Z}(S)$인 것은 정확히 모든 $A \in \mathcal{A}$에서 $a \in \mathbf{Z}(\operatorname{Van}(A)) = A$일 때이므로 $\mathbf{Z}(S) = \bigcap \mathcal{A}$이다. $\mathcal{A} = \emptyset$이면 $S = \emptyset$이고 양쪽이 $k^n$이다. 드 모르간 법칙([[family-of-sets]]의 (5))에 의해 $k^n - \bigcup \mathcal{U} = \bigcap \mathcal{A}$는 대수적 집합이고 $\bigcup \mathcal{U} \in \mathcal{T}$이다.

(iii) $U, U' \in \mathcal{T}$이면 $k^n - (U \cap U') = (k^n - U) \cup (k^n - U')$이고([[de-morgan-laws-sets|드 모르간 법칙]]) 두 대수적 집합의 합집합은 대수적 집합이므로(대수적 집합의 (5)) $U \cap U' \in \mathcal{T}$이다.

$W$가 닫힌집합인 것은 정확히 $k^n - W \in \mathcal{T}$일 때이고, 이것은 $W$가 대수적 집합이라는 말이다. $V$에서 닫힌집합은 닫힌집합과 $V$의 교집합이고([[subspace-topology|부분공간 위상]]의 (2)), 대수적 집합은 정확히 아이디얼 $I$의 $\mathbf{Z}(I)$이다(대수적 집합의 (3)). $V$가 닫힌집합일 때의 문장은 부분공간 위상의 (3)의 (iii)이다.

**2의 증명.** 유한 부분집합은 대수적 집합이다(대수적 집합의 (5)). $\mathbf{Z}(\operatorname{Van}(W))$는 $W$를 품는 대수적 집합이고 $W$를 품는 모든 대수적 집합에 포함된다(점집합의 소멸 아이디얼의 (3)). $\overline{W}$는 $W$를 품는 가장 작은 닫힌집합이므로([[interior-and-closure]]의 (1), (2)) 둘은 같다. 따라서 $\operatorname{Van}(\overline{W}) = \operatorname{Van}(\mathbf{Z}(\operatorname{Van}(W))) = \operatorname{Van}(W)$이다(점집합의 소멸 아이디얼의 (2)).

**3의 증명.** $D(f) = k^n - \mathbf{Z}(f)$는 정의이고, $D(0)$과 $D(1)$은 값이 각각 $0$과 $1$이라는 것에서 나온다. $(fg)(a) = f(a)g(a)$이고 체에서 두 원소의 곱이 $0$이 아닌 것은 정확히 둘 다 $0$이 아닐 때이므로 $D(fg) = D(f) \cap D(g)$이다. $a \notin \mathbf{Z}(f_1, \dots, f_s)$인 것은 정확히 $f_i(a) \ne 0$인 $i$가 있을 때이므로 줄 수식이 성립한다. $s = 0$이면 양쪽이 공집합이다. 대수적 집합은 모두 $\mathbf{Z}(f_1, \dots, f_s)$ 꼴이므로(대수적 집합의 (3)) 열린집합은 유한 개의 주열린집합의 합집합이다. 따라서 열린집합 $U$의 점 $x$마다 $x \in D(f) \subseteq U$인 $f \in P$가 있고, [[basis-of-a-given-topology]]의 (1)에 의해 주열린집합 전체는 기저이다. $V$에 대한 문장은 부분공간 위상의 (5)이다.

**4의 증명.** $A \subseteq k^n$이라 하자. (3)과 [[compact-space]]의 (5)에 의해, 주열린집합으로 이루어진 집합족 $\mathcal{D}$가 $A \subseteq \bigcup \mathcal{D}$를 만족할 때 $\mathcal{D}$의 유한 부분족이 $A$를 덮는 것을 보이면 된다. $E = \{f \in P : D(f) \in \mathcal{D}\}$로 두면 $\mathcal{D} = \{D(f) : f \in E\}$이다. $s \ge 0$과 $f_1, \dots, f_s \in E$로 나타나는 아이디얼 $f_1P + \cdots + f_sP$ 전체의 집합을 $\mathcal{S}$라 하자. $s = 0$일 때의 $\{0\}$이 있으므로 $\mathcal{S}$는 공집합이 아니다. $P$는 극대 조건을 가지므로([[hilbert-basis-theorem-for-the-maximal-condition|극대 조건에 대한 힐베르트 기저 정리]]의 (3)) $\mathcal{S}$에 극대 원소 $J = f_1P + \cdots + f_sP$가 있다([[maximal-condition-on-submodules|극대 조건을 갖는 가군과 환]]의 정의). $f \in E$이면 $f_1P + \cdots + f_sP + fP$도 $\mathcal{S}$의 원소이고 $J$를 포함하므로 $J$와 같고, $f \in J$이다.

$a \in A$라 하자. $f(a) \ne 0$인 $f \in E$가 있고, $f \in J$이므로 $f = f_1h_1 + \cdots + f_sh_s$인 $h_1, \dots, h_s \in P$가 있다([[ideal-generated-by-finitely-many-elements|유한 개의 원소로 생성한 아이디얼]]). $f_1(a), \dots, f_s(a)$가 모두 $0$이면 $f(a) = 0$이므로, $f_i(a) \ne 0$인 $i$가 있다. 따라서 $A \subseteq D(f_1) \cup \cdots \cup D(f_s)$이고, $\{D(f_1), \dots, D(f_s)\}$는 $\mathcal{D}$의 유한 부분족이다.

**5의 증명.** $k^0$의 원소는 빈 열 하나이다. $k^1$의 대수적 집합은 정확히 $k^1$과 유한집합이므로(대수적 집합의 (6)의 (ii)) 열린집합은 정확히 $\emptyset$과 유한집합의 여집합이다.

**6의 증명.** $k$가 무한집합이고 $U$, $U'$이 공집합이 아닌 열린집합이라 하자. (3)에 의해 $\emptyset \ne D(f) \subseteq U$, $\emptyset \ne D(g) \subseteq U'$인 $f, g \in P$가 있다. $D(0) = \emptyset$이므로 $f \ne 0$, $g \ne 0$이고, $P$는 정역이므로([[properties-of-polynomial-rings-in-several-variables|여러 변수의 다항식환이 물려받는 성질]]의 (5)) $fg \ne 0$이다. $\operatorname{Van}(k^n) = \{0\}$이므로(점집합의 소멸 아이디얼의 (5)) $(fg)(a) \ne 0$인 $a \in k^n$이 있고 $a \in D(f) \cap D(g) \subseteq U \cap U'$이다. $n \ge 1$이면 $k^n$에는 서로 다른 두 점이 있고, 두 점의 근방은 언제나 만나므로 $k^n$은 하우스도르프 공간이 아니다.

$k$가 유한집합이면 $k^n$도 유한집합이다([[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)). 따라서 $k^n$의 모든 부분집합은 유한집합이고 (2)에 의해 닫힌집합이므로, 모든 부분집합이 열린집합이다.

**7의 증명.** 이 함수를 $\varphi$라 하고, $k^m$의 닫힌집합을 $\mathbf{Z}(h_1, \dots, h_s)$, $h_j \in k[X_1, \dots, X_m]$으로 쓰자. $q_j = h_j(g_1, \dots, g_m) \in P$로 두면 $q_j(a) = h_j(\varphi(a))$이다([[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (8)의 (ii)). 따라서 $\varphi^{-1}(\mathbf{Z}(h_1, \dots, h_s)) = \mathbf{Z}(q_1, \dots, q_s)$는 닫힌집합이고, [[continuity-criteria]]의 (1)에 의해 $\varphi$는 연속이다.
:::

## 예시와 반례

:::example[원점을 뺀 평면]
$k^2$에서 $D(X) \cup D(Y)$는 $X$좌표나 $Y$좌표가 $0$이 아닌 점 전체, 곧 $k^2 - \{(0, 0)\}$입니다. 원점 하나로 된 집합 $\mathbf{Z}(X, Y)$의 여집합이므로 열린집합입니다. (3)이 말하는 대로 주열린집합 두 개의 합집합입니다.
:::

:::example[정수점의 폐포]
$\mathbb{C}^1$의 부분집합 $\mathbb{Z}$의 폐포는 $\mathbb{C}^1$ 전체입니다. $\mathbb{Z}$를 품는 닫힌집합은 무한집합이므로 (5)에 의해 $\mathbb{C}^1$뿐입니다. 보통 위상에서는 $\mathbb{Z}$가 $\mathbb{C}$의 닫힌집합이므로 두 위상의 폐포가 다릅니다.
:::

:::counterexample[원소 둘인 체 위의 직선]
$k = \mathbb{Z}_2$이면 $k^1$은 점이 둘이고, 한 점 집합 $\{[0]\} = D(X_1 + 1)$과 $\{[1]\} = D(X_1)$은 겹치지 않는 열린집합입니다. (6)의 첫 문장에서 $k$가 무한집합이라는 가정을 뺄 수 없습니다.
:::

:::counterexample[다항식이 아닌 연속함수]
$k$가 무한집합일 때 $k^1$에서 $k^1$로 가는 단사 함수는 모두 연속입니다. 유한집합의 역상이 유한집합이기 때문입니다. 예컨대 $\mathbb{C}$에서 켤레복소수를 취하는 함수는 자리스키 위상에 관하여 연속이지만 다항식의 값으로 나타나지 않습니다. 실수에서 $X$와 값이 같은 다항식은 $X$뿐이기 때문입니다. (7)의 역은 성립하지 않습니다.
:::

## 확인 질문

:::check[k² 에서 D(X) ∩ D(Y) 를 주열린집합 하나로 쓰면?]
$D(XY)$입니다. 두 좌표가 모두 $0$이 아닌 점 전체입니다.
:::

:::check[k 가 무한집합일 때 k¹ 의 무한 부분집합 W 의 폐포는?]
$k^1$ 전체입니다. $k^1$의 닫힌집합은 유한집합과 $k^1$뿐이고, 유한집합은 $W$를 품지 못합니다. $\operatorname{Van}(W) = \{0\}$이라는 말과 같습니다.
:::
