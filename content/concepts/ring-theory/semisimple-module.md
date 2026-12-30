---
title: 반단순가군
title_en: Semisimple Modules
aliases: [완전가약 가군, 반단순 왼쪽 가군, 여가군, 부분가군의 여가군, 단순가군의 직합, semisimple module, completely reducible module, complement of a submodule, direct sum of simple modules]
kind: definition
field: ring-theory
msc: ["16D60", "16D70"]
level: undergrad
summary: 단순 부분가군 유한 개의 합인 왼쪽 가군을 반단순가군이라 한다. 이것은 단순가군 유한 개의 직합과 동형이라는 것, 그리고 유한 길이이면서 모든 부분가군이 직합의 한 조각이 된다는 것과 같다. 반단순가군의 부분가군, 몫가군, 유한 직합은 반단순가군이다.
requires: [ring, left-module, homomorphism-of-left-modules, direct-sum-of-left-modules, composition-series-of-a-left-module, simple-left-module, modules-over-a-division-ring, division-ring, dimension-over-a-field, matrix-ring-over-a-ring]
sources:
  - ref: etingof-introduction-to-representation-theory
    loc: "Definition 2.1, Proposition 2.2, Remark 2.3, p.23"
    checked: original
    note: "출처는 기약 표현의 직합을 반단순 표현이라 하고, 유한차원 반단순 표현의 부분표현이 어떤 꼴인지를 항의 개수에 관한 귀납으로 증명한다. 이 항목은 단순 부분가군 유한 개의 합으로 정의하고, 여가군을 직접 골라 부분가군과 몫가군을 다룬다."
  - ref: mathlib4-noncommutative-algebra
    loc: "Mathlib/RingTheory/SimpleModule/Basic.lean:67, :296, :308"
    checked: original
    note: "출처는 모든 부분가군이 여가군을 갖는 가군을 반단순가군이라 하므로 단순가군이 무한히 많이 드는 것도 포함한다. 이 항목의 정의는 (2)의 (라)처럼 거기에 유한 길이를 더한 것과 같다. :296 과 :308 은 부분가군과 몫가군이 반단순이라는 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$이 단위원을 갖는 [[ring|환]]이고 $M$이 왼쪽 $R$-가군이라 하자. [[left-module|왼쪽 가군]]의 부분가군과 그 합, 몫가군, 유한생성, 스칼라의 제한과 [[homomorphism-of-left-modules|왼쪽 가군의 준동형]], [[direct-sum-of-left-modules|왼쪽 가군의 유한 직합]]의 직합과 내부 직합을 쓴다. 단순가군, 유한 길이, $\operatorname{len}_R$, $[M : S]$는 [[composition-series-of-a-left-module|왼쪽 가군의 조성열과 조르당–횔더 정리]]의 것이다. 단순가군인 부분가군을 단순 부분가군이라 한다.

**반단순가군.** $M$이 **반단순가군**(semisimple module)인 것은 정확히 $0$ 이상인 정수 $n$과 $M$의 단순 부분가군 $S_1, \dots, S_n$이 있어 $M = S_1 + \cdots + S_n$일 때이다. $n = 0$이면 $M = \{0\}$이므로 영가군은 반단순가군이다. 단순가군을 무한히 많이 더한 것까지 반단순가군이라 부르는 책이 많다. 여기서는 유한 개의 합만 반단순가군이라 하므로 보통의 정의보다 좁다.

**여가군.** $N$이 $M$의 부분가군일 때, $M$이 $N$, $K$의 내부 직합인 $M$의 부분가군 $K$를 $M$에서 $N$의 **여가군**(complement)이라 한다.

다음이 성립한다.

1. (조각 고르기) $M = S_1 + \cdots + S_n$이고 모든 $S_i$가 단순 부분가군이며 $N$이 $M$의 부분가군이라 하자.
   - (i) $1 \le i_1 < \cdots < i_t \le n$인 번호가 있어 $M$은 $N, S_{i_1}, \dots, S_{i_t}$의 내부 직합이다. $t = 0$이어도 된다. 특히 $S_{i_1} + \cdots + S_{i_t}$는 $N$의 여가군이다.
   - (ii) $M/N$과 $N$은 각각 $S_1, \dots, S_n$ 가운데 서로 다른 번호의 몇 개의 직합과 동형이다.
2. (같은 조건) 다음은 서로 동치이다.
   - (가) $M$은 반단순가군이다.
   - (나) $M$은 단순 부분가군 유한 개의 내부 직합이다.
   - (다) $M$은 단순가군 유한 개의 직합과 동형이다.
   - (라) $M$은 유한 길이이고 $M$의 모든 부분가군은 여가군을 갖는다.

   $M \cong S_1 \oplus \cdots \oplus S_n$이고 모든 $S_i$가 단순가군이면 $n = \operatorname{len}_R M$이고, 단순가군 $S$마다 $S_i \cong S$인 $i$의 개수는 $[M : S]$이다.
3. (물려받는 성질)
   - (i) $M$이 반단순가군이면 $M$의 모든 부분가군과 몫가군은 반단순가군이고 $M$은 유한생성이다. 반단순가군과 동형인 가군은 반단순가군이다.
   - (ii) $N_1, \dots, N_m$이 $M$의 부분가군이고 모두 반단순가군이면 $N_1 + \cdots + N_m$도 반단순가군이다. 반단순가군 유한 개의 직합은 반단순가군이다.
4. (스칼라의 제한) $R'$이 단위원을 갖는 환이고 $\theta : R' \to R$이 $\theta(1) = 1$인 전사 환 준동형이라 하자. $M$이 반단순 왼쪽 $R$-가군인 것은 정확히 $\theta$로 스칼라를 제한한 왼쪽 $R'$-가군 $M$이 반단순가군일 때이다. $M$의 부분가군 $N$의 여가군도 두 쪽에서 같다.
5. (나눗셈환) $D$가 [[division-ring|나눗셈환]]이면 왼쪽 $D$-가군이 반단순가군인 것은 정확히 유한생성일 때이다. 특히 체 위의 벡터공간이 반단순가군인 것은 정확히 [[dimension-over-a-field|유한차원]]일 때이다.
:::

:::english
Let $R$ be a ring with identity and $M$ a left $R$-module. We use submodules and their sums, quotient modules, finite generation and restriction of scalars from the entry on left modules, homomorphisms of left modules, and the direct sums and internal direct sums of the entry on finite direct sums of left modules. Simple modules, finite length, $\operatorname{len}_R$ and $[M : S]$ are those of the entry on composition series of a left module. A submodule that is a simple module is called a simple submodule.

**Semisimple modules.** $M$ is a **semisimple module** exactly when there are an integer $n \ge 0$ and simple submodules $S_1, \dots, S_n$ of $M$ with $M = S_1 + \cdots + S_n$. If $n = 0$ then $M = \{0\}$, so the zero module is semisimple. Many books also call sums of infinitely many simple modules semisimple. Here only finite sums are called semisimple, so the definition is narrower than the usual one.

**Complements.** Let $N$ be a submodule of $M$. A submodule $K$ of $M$ such that $M$ is the internal direct sum of $N$ and $K$ is called a **complement** of $N$ in $M$.

The following hold.

1. (Choosing pieces) Let $M = S_1 + \cdots + S_n$ with all $S_i$ simple submodules, and let $N$ be a submodule of $M$.
   - (i) There are indices $1 \le i_1 < \cdots < i_t \le n$ such that $M$ is the internal direct sum of $N, S_{i_1}, \dots, S_{i_t}$. Here $t = 0$ is allowed. In particular $S_{i_1} + \cdots + S_{i_t}$ is a complement of $N$.
   - (ii) Each of $M/N$ and $N$ is isomorphic to a direct sum of some of $S_1, \dots, S_n$ with distinct indices.
2. (Equivalent conditions) The following are equivalent.
   - (가) $M$ is semisimple.
   - (나) $M$ is the internal direct sum of finitely many simple submodules.
   - (다) $M$ is isomorphic to a direct sum of finitely many simple modules.
   - (라) $M$ has finite length and every submodule of $M$ has a complement.

   If $M \cong S_1 \oplus \cdots \oplus S_n$ with all $S_i$ simple, then $n = \operatorname{len}_R M$, and for each simple module $S$ the number of $i$ with $S_i \cong S$ is $[M : S]$.
3. (Inheritance)
   - (i) If $M$ is semisimple, then all submodules and quotient modules of $M$ are semisimple and $M$ is finitely generated. A module isomorphic to a semisimple module is semisimple.
   - (ii) If $N_1, \dots, N_m$ are submodules of $M$ that are all semisimple, then $N_1 + \cdots + N_m$ is semisimple. A direct sum of finitely many semisimple modules is semisimple.
4. (Restriction of scalars) Let $R'$ be a ring with identity and $\theta : R' \to R$ a surjective ring homomorphism with $\theta(1) = 1$. $M$ is a semisimple left $R$-module exactly when $M$ is semisimple as a left $R'$-module by restriction of scalars along $\theta$. The complements of a submodule $N$ of $M$ are also the same on both sides.
5. (Division rings) If $D$ is a division ring, a left $D$-module is semisimple exactly when it is finitely generated. In particular, a vector space over a field is semisimple exactly when it is finite-dimensional.
:::

## 직관

유한 길이인 가군은 단순가군을 층층이 쌓은 것이지만, 층끼리 어떻게 붙어 있는지는 가군마다 다릅니다. 반단순가군은 층이 붙어 있지 않고 나란히 놓인 가군입니다. 그래서 단순가군의 종류와 개수만 알면 가군이 정해집니다.

알아보는 방법은 여가군입니다. 벡터공간에서 부분공간의 기저를 전체의 기저로 늘리면 남은 벡터들이 나머지 조각을 만듭니다. (1)은 같은 일을 단순 부분가군으로 합니다. 이미 가진 것에 $S_1, S_2, \dots$를 차례로 더해 보면서, $S_i$가 이미 들어 있으면 건너뛰고 아니면 넣습니다. $S_i$는 단순가군이므로 "일부만 겹치는" 일이 없습니다. 이 점이 $0$이 아닌 벡터 하나를 덧붙이는 것과 같은 구실을 합니다.

정의에서 합을 유한 개로 제한한 것은 이 강의에서 다루는 가군이 모두 유한생성이기 때문입니다. 유한 개이면 번호 차례로 조각을 고를 수 있습니다.

## 증명

:::idea
단순 부분가군 $S_i$와 부분가군 $T$의 교집합은 $\{0\}$이거나 $S_i$이다. 그래서 $S_i$를 $T$에 더하면 아무것도 달라지지 않거나 내부 직합이 된다. (2)의 (라)에서 (가)로 갈 때는 반단순가군인 부분가군 가운데 극대인 것의 여가군을 본다.
:::

:::hint
(1)의 (ii)에서 $N$은 여가군 $K$에 대한 몫 $M/K$와 동형이다. (i)을 $K$에 다시 쓴다.
:::

:::hint
(라)를 가정하고 $N$을 반단순가군인 부분가군 가운데 극대인 것, $K$를 그 여가군이라 하자. $K \ne \{0\}$이면 $K$ 안에 단순 부분가군이 있다.
:::

:::proof
**1의 증명.** (i) $T_0 = N$, $1 \le i \le n$이면 $T_i = T_{i-1} + S_i$라 하자. $S_i \cap T_{i-1}$은 $S_i$의 부분가군이므로 $\{0\}$이거나 $S_i$이다. $S_i$이면 $T_i = T_{i-1}$이고, $\{0\}$이면 [[direct-sum-of-left-modules|왼쪽 가군의 유한 직합]]의 (2)의 (ii)에 의해 $T_i$는 $T_{i-1}$, $S_i$의 내부 직합이다. 뒤의 경우인 $i$를 작은 것부터 $i_1, \dots, i_t$라 하자. $T_n = N + M = M$이고, 같은 항목의 (2)의 (iii)을 차례로 쓰면 $M$은 $N, S_{i_1}, \dots, S_{i_t}$의 내부 직합이다.

$K = S_{i_1} + \cdots + S_{i_t}$라 하자. $t \ge 1$이면 $x \in M$을 $N$과 각 $S_{i_j}$의 성분으로 적는 방법이 하나뿐이므로, $M$은 $N$, $K$의 내부 직합이고 $K$는 $S_{i_1}, \dots, S_{i_t}$의 내부 직합이다. $t = 0$이면 $K = \{0\}$이고 $M = N$이다.

(ii) $K$가 (i)의 여가군이면 $M/N \cong K \cong S_{i_1} \oplus \cdots \oplus S_{i_t}$이다. $K$에 (i)을 쓰면 $K$의 여가군 $K'$으로서 $S_1, \dots, S_n$ 가운데 몇 개의 내부 직합인 것이 있다. $N$과 $K'$은 둘 다 $K$의 여가군이므로 $N \cong M/K \cong K'$이다.

**2의 증명.** (가)에서 (나)는 (1)의 (i)에서 $N = \{0\}$으로 둔 것이고, (나)에서 (가)는 정의이다. (나)와 (다)가 같다는 것은 왼쪽 가군의 유한 직합의 (2)의 (i), (iv)이다. $M$이 단순 부분가군 $S_1, \dots, S_n$의 내부 직합이면 [[composition-series-of-a-left-module|왼쪽 가군의 조성열과 조르당–횔더 정리]]의 (3)의 (iii)에 의해 $M$은 유한 길이이고 $\operatorname{len}_R M = \sum_i \operatorname{len}_R S_i = n$, $[M : S] = \sum_i [S_i : S]$이다. $[S_i : S]$는 $S_i \cong S$이면 $1$, 아니면 $0$이다. 이것이 마지막 문장이고, (1)의 (i)과 함께 (라)를 준다.

(라)를 가정하자. 조성열 항목의 (4)의 (i)에 의해 $M$은 극대 조건과 극소 조건을 갖는다. 반단순가군인 부분가군 전체의 집합은 $\{0\}$을 원소로 가지므로 극대 원소 $N$을 갖는다. $K$를 $N$의 여가군이라 하자. $K \ne \{0\}$이면 같은 항목의 (4)의 (ii), (iv)에 의해 $K$에 단순 부분가군 $S$가 있다. $N + S$는 단순 부분가군 유한 개의 합이므로 반단순가군이고, $N \cap S \subseteq N \cap K = \{0\}$이므로 $N$과 다르다. $N$이 극대 원소라는 것에 어긋나므로 $K = \{0\}$이고 $M = N$이다.

**3의 증명.** (i) 부분가군과 몫가군은 (1)의 (ii)와 (2)의 (다)이다. $S_i$는 [[simple-left-module|단순가군]]의 (1)에 의해 $0$이 아닌 원소 하나로 생성되므로 $M$은 유한생성이다. 동형사상은 단순 부분가군을 단순 부분가군으로, 합을 합으로 보낸다.

(ii) $N_1, \dots, N_m$의 단순 부분가군들을 모두 더한 것이 $N_1 + \cdots + N_m$이다. 직합은 $N_i$와 동형인 부분가군 $\operatorname{Ran} \iota_i$들의 합이다.

**4의 증명.** [[left-module|왼쪽 가군]]의 (8)의 (i)에 의해 두 쪽의 부분가군이 같고, 부분가군의 합과 교집합은 덧셈과 집합만으로 정해진다. 조성열 항목의 (1)의 (iii)에 의해 단순 부분가군도 같다.

**5의 증명.** 반단순가군은 (3)의 (i)에 의해 유한생성이다. $V$가 유한생성 왼쪽 $D$-가군이면 [[modules-over-a-division-ring|나눗셈환 위의 가군]]의 (1)의 (iii)에 의해 $V \cong D^n$이고, 같은 항목의 (1)의 (ii)에 의해 왼쪽 $D$-가군 $D$는 길이가 $1$, 곧 단순가군이다. 체이면 유한생성은 유한차원이라는 것이다.
:::

## 예시와 반례

:::example[$\mathbb{Z}_6$은 반단순가군이다]
$\mathbb{Z}$-가군 $\mathbb{Z}_6$에서 $S_1 = \{[0], [3]\}$, $S_2 = \{[0], [2], [4]\}$는 원소의 개수가 소수이므로 단순 부분가군입니다. $[1] = [3] + [4]$이므로 $\mathbb{Z}_6 = S_1 + S_2$이고 $\mathbb{Z}_6$은 반단순가군입니다. $S_1$과 $S_2$는 서로의 여가군입니다.
:::

:::counterexample[유한 길이여도 반단순가군이 아닐 수 있다]
$\mathbb{Z}$-가군 $\mathbb{Z}_4$의 부분가군은 $\{[0]\}$, $\{[0], [2]\}$, $\mathbb{Z}_4$ 셋뿐입니다. 단순 부분가군은 $\{[0], [2]\}$ 하나이므로 단순 부분가군의 합은 $\mathbb{Z}_4$가 되지 않습니다. (2)의 (라)로 보아도 $\{[0], [2]\}$에 여가군이 없습니다.
:::

:::counterexample[단순가군 둘로 쌓은 $k^2$도 반단순가군이 아닐 수 있다]
$k$가 체이고 $T$가 [[matrix-ring-over-a-ring|환 위의 행렬환]] $M_{2 \times 2}(k)$의 위삼각행렬 전체라 하겠습니다. 왼쪽 $T$-가군 $k^2$의 부분가군은 $\{0\}$, $ke_1$, $k^2$뿐입니다. $x$의 둘째 성분이 $0$이 아니면 $E_{1,2}x$와 $E_{2,2}x$가 $e_1$, $e_2$의 $0$이 아닌 스칼라배이기 때문입니다. $ke_1$에는 여가군이 없으므로 $k^2$은 반단순가군이 아닙니다. 같은 $k^2$을 $k$-가군으로 보면 (5)에 의해 반단순가군입니다.
:::

## 확인 질문

:::check[반단순가군 $M$에서 $N$의 여가군은 하나뿐인가?]
아닐 수 있습니다. $M = k^2$이고 $k$가 체이면 $ke_1$의 여가군은 $ke_1$과 다른 모든 $1$차원 부분공간입니다. 다만 여가군은 모두 $M/N$과 동형이므로 서로 동형입니다.
:::

:::check[$M$이 반단순가군이고 $\operatorname{len}_R M = 1$이면 $M$은 어떤 가군인가?]
단순가군입니다. 거꾸로 단순가군은 $n = 1$로 두면 반단순가군입니다. 길이가 $0$인 반단순가군은 영가군입니다.
:::
