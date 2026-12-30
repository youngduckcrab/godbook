---
title: 근기와 단순가군, 나카야마 보조정리
title_en: The Radical, Simple Modules and Nakayama's Lemma
aliases: [비가환 나카야마 보조정리, 비가환환의 나카야마 보조정리, 극대 왼쪽 아이디얼의 교집합, 단순가군의 소멸, noncommutative Nakayama lemma, intersection of maximal left ideals]
kind: theorem
field: ring-theory
msc: ["16N20", "16D60"]
level: undergrad
summary: 근기는 모든 단순가군에 0으로 작용하고 모든 극대 왼쪽 아이디얼에 포함된다. 환이 극대 조건을 가지면 거꾸로 극대 왼쪽 아이디얼의 교집합이 근기이다. 유한생성 가군이 자신의 근기 배와 같으면 영가군이라는 나카야마 보조정리도 증명한다.
requires: [ring, jacobson-radical, left-module, homomorphism-of-left-modules, composition-series-of-a-left-module, simple-left-module, semisimple-module, semisimple-ring]
proof: full
sources:
  - ref: mathlib4-noncommutative-algebra
    loc: "Mathlib/RingTheory/Jacobson/Radical.lean:133, :141, :197, :206; Mathlib/RingTheory/Jacobson/Semiprimary.lean:36, :44"
    checked: original
    note: "근기와 극대 왼쪽 아이디얼의 관계, 나카야마 보조정리, 반단순환의 근기가 0 이라는 것, 근기가 반단순가군을 소멸시킨다는 것이다. 출처는 근기를 극대 왼쪽 아이디얼의 교집합으로 정의하므로 (3)의 (ii)의 첫째 조건과 둘째 조건이 같다는 것이 정의이다. 이 항목은 원소로 정한 근기에서 시작하므로 그것을 극대 조건 아래에서 증명한다. 나카야마 보조정리의 증명도 다르다. 여기서는 생성원의 개수가 가장 적은 경우를 본다."
  - ref: etingof-introduction-to-representation-theory
    loc: "2.5절, Definition 2.9, p.26"
    checked: original
    note: "출처는 유한차원 대수에서 모든 기약 표현에 0 으로 작용하는 원소의 집합을 근기로 정의한다. (3)의 (ii)의 셋째 조건이다."
  - ref: bresar-wedderburn-artin
    loc: "Example 2.13, p.5"
    checked: original
    note: "반례 '근기가 $0$이어도 반단순환이 아닐 수 있다'의 환은 출처가 극소 왼쪽 아이디얼이 없는 예로 드는 정수환이다. 이 항목은 멱등원이 모자란다는 것으로 보인다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$이 단위원 $1 \ne 0$을 갖는 [[ring|환]]이고 $J = \operatorname{Jac}(R)$이 [[jacobson-radical|제이컵슨 근기]]라 하자. [[left-module|왼쪽 가군]]의 유한생성과 $LN$, [[homomorphism-of-left-modules|왼쪽 가군의 준동형]]을 쓴다. 단순가군과 극대 조건은 [[composition-series-of-a-left-module|왼쪽 가군의 조성열과 조르당–횔더 정리]]의 것, 극대 왼쪽 아이디얼은 [[simple-left-module|단순가군]]의 것이다. $J$는 양쪽 아이디얼이므로, $J$의 원소와 가군 $M$의 원소의 곱의 유한 합 전체인 $JM$은 $M$의 부분가군이다.

1. (단순가군) $S$가 단순 왼쪽 $R$-가군이면 $JS = \{0\}$이다.
2. (극대 왼쪽 아이디얼) $L$이 $R$의 극대 왼쪽 아이디얼이면 $J \subseteq L$이다.
3. (극대 조건을 가질 때) 왼쪽 $R$-가군 $R$이 극대 조건을 가진다고 하자.
   - (i) $L$이 $R$의 왼쪽 아이디얼이고 $L \ne R$이면 $L \subseteq P$인 극대 왼쪽 아이디얼 $P$가 있다.
   - (ii) $x \in R$에 대하여 다음 셋은 서로 동치이다. $x \in J$이다. 모든 극대 왼쪽 아이디얼 $L$에서 $x \in L$이다. 모든 단순 왼쪽 $R$-가군 $S$와 $s \in S$에서 $xs = 0$이다.
4. (나카야마 보조정리) $M$이 유한생성 왼쪽 $R$-가군이라 하자.
   - (i) $JM = M$이면 $M = \{0\}$이다.
   - (ii) $N$이 $M$의 부분가군이고 $N + JM = M$이면 $N = M$이다.
   - (iii) $n$이 $0$ 이상인 정수이고 $x_1, \dots, x_n \in M$이라 하자. $x_1, \dots, x_n$이 $M$을 생성하는 것은 정확히 $x_1 + JM, \dots, x_n + JM$이 $M/JM$을 생성할 때이다.
5. (반단순가군)
   - (i) $M$이 [[semisimple-module|반단순]] 왼쪽 $R$-가군이면 $JM = \{0\}$이다.
   - (ii) $M$이 왼쪽 $R$-가군이고 $N$이 $M/N$이 반단순가군인 부분가군이면 $JM \subseteq N$이다.
   - (iii) $R$이 [[semisimple-ring|반단순환]]이면 $J = \{0\}$이다.
:::

:::english
Let $R$ be a ring with identity $1 \ne 0$ and let $J = \operatorname{Jac}(R)$ be its Jacobson radical. We use finite generation and $LN$ for left modules, and homomorphisms of left modules. Simple modules and the maximal condition are those of the entry on composition series of a left module, and maximal left ideals are those of the entry on simple modules. Since $J$ is a two-sided ideal, the set $JM$ of all finite sums of products of an element of $J$ and an element of a module $M$ is a submodule of $M$.

1. (Simple modules) If $S$ is a simple left $R$-module, then $JS = \{0\}$.
2. (Maximal left ideals) If $L$ is a maximal left ideal of $R$, then $J \subseteq L$.
3. (Under the maximal condition) Suppose that the left $R$-module $R$ satisfies the maximal condition.
   - (i) If $L$ is a left ideal of $R$ and $L \ne R$, there is a maximal left ideal $P$ with $L \subseteq P$.
   - (ii) For $x \in R$ the following three are equivalent: $x \in J$; $x \in L$ for every maximal left ideal $L$; $xs = 0$ for every simple left $R$-module $S$ and every $s \in S$.
4. (Nakayama's lemma) Let $M$ be a finitely generated left $R$-module.
   - (i) If $JM = M$, then $M = \{0\}$.
   - (ii) If $N$ is a submodule of $M$ and $N + JM = M$, then $N = M$.
   - (iii) Let $n$ be an integer with $n \ge 0$ and $x_1, \dots, x_n \in M$. The elements $x_1, \dots, x_n$ generate $M$ exactly when $x_1 + JM, \dots, x_n + JM$ generate $M/JM$.
5. (Semisimple modules)
   - (i) If $M$ is a semisimple left $R$-module, then $JM = \{0\}$.
   - (ii) If $M$ is a left $R$-module and $N$ is a submodule such that $M/N$ is semisimple, then $JM \subseteq N$.
   - (iii) If $R$ is a semisimple ring, then $J = \{0\}$.
:::

## 직관

근기를 원소의 역원으로 정했지만, 가군에서 보면 뜻이 더 또렷합니다. 단순가군들만 보아서는 근기의 원소를 $0$과 구별할 수 없습니다. 근기의 원소는 어느 단순가군에나 $0$으로 작용하기 때문입니다. 환에 극대 조건이 있으면 거꾸로, 모든 단순가군에 $0$으로 작용하는 원소는 근기의 원소뿐입니다.

나카야마 보조정리는 유한생성 가군에서 $JM$이 무시할 만큼 작다고 말합니다. $M$을 생성하는지는 $M/JM$에서만 확인하면 됩니다. $M/JM$은 $R/J$ 위의 가군이므로 $M$보다 다루기 쉽습니다. 가환환에는 [[nakayama-lemma|나카야마 보조정리]]가 이미 있습니다. 이 항목의 (4)는 곱의 순서를 바꿀 수 없는 환에서 행렬식을 쓰지 않고 같은 결론을 얻습니다.

## 증명

:::idea
$x \in J$가 단순가군의 원소 $s$를 $0$으로 보내지 않으면 $s = r(xs)$로 되돌릴 수 있다. 그러면 가역원 $1 - rx$의 몫인 원소가 $s$를 없앤다. 나카야마 보조정리에서도 $1 - a$($a \in J$)가 가역원이라는 것으로 생성원 하나를 지운다.
:::

:::hint
(4)의 (i)에서 생성원의 개수가 가장 적은 $x_1, \dots, x_n$을 잡고 $x_n = a_1x_1 + \cdots + a_nx_n$, $a_i \in J$로 써 보라.
:::

:::proof
**1의 증명.** $x \in J$, $s \in S$이고 $xs \ne 0$이라 하자. [[simple-left-module|단순가군]]의 (1)에 의해 $R(xs) = S$이므로 $r(xs) = s$인 $r \in R$이 있고 $(1 - rx)s = 0$이다. $u(1 - rx) = 1$인 $u$를 곱하면 $s = 0$이고 $xs = 0$이다. 이것은 모순이다.

**2의 증명.** 단순가군의 (2)의 (i)에 의해 $R/L$은 단순가군이다. $x \in J$이면 (1)에 의해 $x + L = x(1 + L) = 0$이므로 $x \in L$이다.

**3의 증명.** (i) [[composition-series-of-a-left-module|왼쪽 가군의 조성열과 조르당–횔더 정리]]의 (4)의 (iii)에 의해 $L \subseteq P$이고 $R/P$가 단순가군인 왼쪽 아이디얼 $P$가 있다. 단순가군의 (2)의 (i)에 의해 $P$는 극대 왼쪽 아이디얼이다.

(ii) $x \in J$이면 (1)에 의해 셋째 조건이 성립한다. 셋째 조건이 성립하고 $L$이 극대 왼쪽 아이디얼이면, $R/L$이 단순가군이므로 $x + L = x(1 + L) = 0$이고 $x \in L$이다. 둘째 조건이 성립하고 $r \in R$이라 하자. $R(1 - rx) \ne R$이면 (i)에 의해 $1 - rx \in P$인 극대 왼쪽 아이디얼 $P$가 있다. $x \in P$이므로 $rx \in P$이고 $1 \in P$이다. 이것은 $P \ne R$과 모순이다. 따라서 $R(1 - rx) = R$이고 $u(1 - rx) = 1$인 $u$가 있다. $r$은 임의의 원소이므로 $x \in J$이다.

**4의 증명.** (i) $JM = M$이고 $M \ne \{0\}$이라 하자. $M$을 생성하는 유한 열 가운데 길이 $n$이 가장 작은 것 $x_1, \dots, x_n$을 잡으면 $n \ge 1$이다. $a \in J$, $r \in R$이면 $a(rx_i) = (ar)x_i$이고 $ar \in J$이므로, $JM$의 모든 원소는 $a_1x_1 + \cdots + a_nx_n$($a_i \in J$) 꼴이다. $x_n \in M = JM$을 이렇게 쓰면
$$
(1 - a_n)x_n = \sum_{i=1}^{n-1} a_ix_i
$$
이다. [[jacobson-radical|제이컵슨 근기]]의 (2)의 (i)에 의해 $1 - a_n$은 가역원이므로 $x_n \in Rx_1 + \cdots + Rx_{n-1}$이고, $M$은 $x_1, \dots, x_{n-1}$로 생성된다. 이것은 $n$이 가장 작다는 것과 모순이다.

(ii) $M/N$은 유한생성이고, [[homomorphism-of-left-modules|왼쪽 가군의 준동형]]의 (2)의 (iii)에 의해 $J(M/N) = (JM + N)/N = M/N$이다. (i)에 의해 $M/N = \{0\}$이다.

(iii) $N = Rx_1 + \cdots + Rx_n$이라 하자. $x_1 + JM, \dots, x_n + JM$이 $M/JM$을 생성하는 것은 $N + JM = M$이라는 것이다. (ii)에 의해 이것은 $N = M$과 같다.

**5의 증명.** (i) $M = S_1 + \cdots + S_n$이고 $S_i$가 단순 부분가군이면 [[left-module|왼쪽 가군]]의 (9)의 (ii)와 (1)에 의해 $JM = JS_1 + \cdots + JS_n = \{0\}$이다. (ii) (i)에 의해 $J(M/N) = \{0\}$이고, 이것은 $JM \subseteq N$이라는 것이다. (iii) 왼쪽 $R$-가군 $R$이 반단순가군이므로 (i)에 의해 $JR = \{0\}$이고 $J = J1 \subseteq JR$이다.
:::

## 예시와 반례

:::example[생성원의 개수 세기]
$R = \mathbb{Z}_8$이고 $M = \mathbb{Z}_8 \oplus \mathbb{Z}_2$라 합시다. $J = \{[0], [2], [4], [6]\}$이므로 $JM$은 첫째 성분이 $J$에 속하고 둘째 성분이 $0$인 원소 전체이고, $M/JM$은 원소가 $4$개입니다. $R/J \cong \mathbb{Z}_2$ 위의 $2$차원 공간이므로 원소 하나로 생성되지 않습니다. (4)의 (iii)에 의해 $M$도 원소 하나로 생성되지 않고, $M$의 두 원소가 $M$을 생성하는지는 $\mathbb{Z}_2$ 위에서 일차독립인지로 정해집니다.
:::

:::counterexample[유한생성이 아니면 나카야마 보조정리가 성립하지 않는다]
$S$를 분모를 홀수로 쓸 수 있는 유리수 전체의 환이라 합시다. $r \in S$이면 $1 - 2r$은 분자와 분모를 모두 홀수로 쓸 수 있으므로 $S$의 가역원이고, 따라서 $2 \in \operatorname{Jac}(S)$입니다. $S$-가군 $\mathbb{Q}$에서는 $x = 2 \cdot \frac{x}{2}$이므로 $\operatorname{Jac}(S)\mathbb{Q} = \mathbb{Q}$이지만 $\mathbb{Q} \ne \{0\}$입니다. $\mathbb{Q}$는 $S$ 위에서 유한생성이 아닙니다.
:::

:::counterexample[근기가 $0$이어도 반단순환이 아닐 수 있다]
(5)의 (iii)의 역은 성립하지 않습니다. $\operatorname{Jac}(\mathbb{Z}) = \{0\}$이지만 $\mathbb{Z}$는 반단순환이 아닙니다. $2\mathbb{Z} = \mathbb{Z}e$인 멱등원 $e$가 없기 때문입니다. $\mathbb{Z}$의 멱등원은 $0$과 $1$뿐입니다.
:::

## 확인 질문

:::check[$I$가 $J$에 포함되는 왼쪽 아이디얼이고 $M$이 유한생성이며 $IM = M$이면 $M$은 무엇인가?]
$\{0\}$입니다. $M = IM \subseteq JM \subseteq M$이므로 $JM = M$이고 (4)의 (i)을 쓸 수 있습니다.
:::

:::check[$k$가 체일 때 $k[X]$-가군 $k$에서 $X$가 $0$으로 작용하면 $X \in \operatorname{Jac}(k[X])$인가?]
아닙니다. 단순가군 하나만 본 것입니다. $X$가 $1$을 곱하는 것으로 작용하는 단순가군 $k[X]/(X - 1)k[X]$에서는 $X$가 $0$으로 작용하지 않으므로, (1)에 의해 $X$는 근기에 속하지 않습니다.
:::
