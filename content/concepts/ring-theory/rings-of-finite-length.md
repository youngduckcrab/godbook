---
title: 유한 길이인 환
title_en: Rings of Finite Length
aliases: [크룰 차원이 0 인 환의 구조, 아르틴 환, ring of finite length, artinian ring]
kind: theorem
field: ring-theory
msc: ["13E10", "13C15"]
level: undergrad
summary: 환이 자기 자신 위의 가군으로 유한 길이인 것은 극대 조건을 갖고 모든 소 아이디얼이 극대 아이디얼인 것과 같다. 이런 환은 소 아이디얼이 유한 개이고, 그 소 아이디얼에서의 분수환인 국소환의 직곱으로 갈라진다.
requires: [ring, field, module, ideal, ring-homomorphism, first-isomorphism-theorem-for-rings, direct-product-of-rings, principal-ideal-domain, maximal-and-prime-ideals, ideals-of-a-quotient-ring, product-of-finitely-many-ideals, radical-of-an-ideal, comaximal-ideals, chinese-remainder-theorem-for-rings, generated-submodule, dimension-over-a-field, maximal-condition-on-submodules, permanence-of-the-maximal-condition, ring-of-fractions, local-ring, minimal-prime-ideals, primary-ideal, finitely-generated-algebra, krull-dimension, dimension-and-algebraic-independence, length-of-a-module, finite-length-criterion]
proof: full
sources:
  - ref: stacks-project-algebra
    loc: "절 Artinian rings, Definition 00J5, algebra.tex:12714–12718; Lemma 00J6, algebra.tex:12720–12728; Lemma 00J7, algebra.tex:12730–12743; Lemma 00J8, algebra.tex:12745–12762; Lemma 00JA, algebra.tex:12764–12791; Lemma 00JB, algebra.tex:12793–12826; 절 Dimension, Lemma 00KH, algebra.tex:14370–14404; 절 Length, Lemma 00IW, algebra.tex:12427–12449; Lemma 00J0, algebra.tex:12496–12513; 절 Applications of dimension theory, Lemma 0ALW, algebra.tex:14797–14846"
    checked: original
    note: "출처는 아이디얼의 내림 사슬이 멈추는 환을 아르틴 환이라 정하고, Lemma 00JB 에서 그것이 유한 길이인 것과 같음을, Lemma 00KH 에서 극대 조건(출처의 말로는 Noetherian)을 갖고 차원이 0 인 것과 같음을 보인다. 이 항목은 아르틴 환이라는 이름을 쓰지 않고 유한 길이로 적었으며, 극소 조건만으로 유한 길이가 되는지는 다루지 않는다. (2)에서 극대 아이디얼이 유한 개라는 것은 Lemma 00J7, 그 곱의 거듭제곱이 {0} 이라는 것은 야콥슨 근기가 멱영이라는 Lemma 00J8 에 해당하고, (3)은 Lemma 00JA 와 00JB 의 끝부분에 해당한다. (4)의 두 방향은 Lemma 00IW 와 00J0 에서 가군을 환 자신으로 둔 것이다. (5)는 Lemma 0ALW 의 (1), (5), (6)과 겹치고, 유한차원이면 아르틴 환이라는 쪽은 Lemma 00J6 이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 차원을 말하던 설명을 높이의 말로 고치고 반례를 보완. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$이 단위원을 갖는 [[ring|가환환]]이라 하자. $R$을 $R$-[[module|가군]]으로 볼 때의 부분가군은 [[ideal|아이디얼]]이다. 유한 길이는 [[length-of-a-module|가군의 길이]]의 것이고, $R$-가군 $R$이 유한 길이일 때 환 $R$이 **유한 길이이다**라고 한다. 극대 조건은 [[maximal-condition-on-submodules|극대 조건을 갖는 가군과 환]], $\operatorname{kdim}$은 [[krull-dimension|소 아이디얼의 사슬과 크룰 차원]], 국소환과 $R_{\mathfrak{m}}$은 [[local-ring|국소환과 소 아이디얼에서의 분수환]], 아이디얼의 거듭제곱은 [[product-of-finitely-many-ideals|아이디얼의 유한 곱과 거듭제곱]]의 것이다.

1. (판정) 다음은 서로 같다.
   - (가) 환 $R$이 유한 길이이다.
   - (나) $R$이 극대 조건을 갖고 $R$의 모든 [[maximal-and-prime-ideals|소 아이디얼]]이 극대 아이디얼이다.
   - (다) $R$이 극대 조건을 갖고 $\operatorname{kdim} R = 0$이다.
2. (소 아이디얼) 환 $R$이 유한 길이이면, $R$의 소 아이디얼은 유한 개이고 하나 이상 있다. 그 전체를 $\mathfrak{m}_1, \dots, \mathfrak{m}_r$이라 하면 $(\mathfrak{m}_1 \cdots \mathfrak{m}_r)^n = \{0\}$인 자연수 $n$이 있다.
3. (국소환의 직곱) (2)의 $\mathfrak{m}_1, \dots, \mathfrak{m}_r$과 $n$에 대하여, $x$를 모든 $i$에서 $i$번째 성분이 $x + \mathfrak{m}_i^n$인 원소로 보내는 함수
   $$
   R \to \prod_{i=1}^{r} R/\mathfrak{m}_i^n
   $$
   은 환 동형사상이다. 각 $R/\mathfrak{m}_i^n$은 국소환이고, $x + \mathfrak{m}_i^n$을 $\frac{x}{1}$로 보내는 함수 $R/\mathfrak{m}_i^n \to R_{\mathfrak{m}_i}$는 환 동형사상이다.
4. (국소환) $(R, \mathfrak{m})$이 극대 조건을 갖는 국소환이면, 환 $R$이 유한 길이인 것은 정확히 $\mathfrak{m}^n = \{0\}$인 자연수 $n$이 있을 때이다.
5. (체 위의 유한생성 대수) $k$가 [[field|체]]이고 $A$가 [[finitely-generated-algebra|유한생성 대수]]의 뜻에서 유한생성 가환 $k$-대수이면 다음은 서로 같다: 환 $A$가 유한 길이이다, $A$가 $k$ 위에서 [[dimension-over-a-field|유한차원]]이다, $\operatorname{kdim} A = 0$이다.
6. (예) 원소가 유한 개인 가환환은 유한 길이이다. 특히 $n \ge 2$이면 $\mathbb{Z}_n$이 그렇다. $k$가 체이고 $f \in k[X]$가 상수 다항식이 아니면 $k[X]/fk[X]$는 유한 길이이다. 체도 유한 길이이다.
:::

:::english
Let $R$ be a commutative ring with identity. When $R$ is regarded as an $R$-module, its submodules are the ideals. Finite length is that of the length of a module, and we say that the ring $R$ **has finite length** when the $R$-module $R$ has finite length. The maximal condition, $\operatorname{kdim}$, local rings and $R_{\mathfrak{m}}$, and powers of ideals are those of the corresponding items.

1. (Criterion) The following are equivalent.
   - (a) The ring $R$ has finite length.
   - (b) $R$ satisfies the maximal condition and every prime ideal of $R$ is a maximal ideal.
   - (c) $R$ satisfies the maximal condition and $\operatorname{kdim} R = 0$.
2. (Prime ideals) If the ring $R$ has finite length, then $R$ has finitely many prime ideals, and at least one. If they are $\mathfrak{m}_1, \dots, \mathfrak{m}_r$, then $(\mathfrak{m}_1 \cdots \mathfrak{m}_r)^n = \{0\}$ for some positive integer $n$.
3. (Product of local rings) For $\mathfrak{m}_1, \dots, \mathfrak{m}_r$ and $n$ as in (2), the function
   $$
   R \to \prod_{i=1}^{r} R/\mathfrak{m}_i^n
   $$
   sending $x$ to the element whose $i$-th component is $x + \mathfrak{m}_i^n$ for every $i$ is a ring isomorphism. Each $R/\mathfrak{m}_i^n$ is a local ring, and the function $R/\mathfrak{m}_i^n \to R_{\mathfrak{m}_i}$ sending $x + \mathfrak{m}_i^n$ to $\frac{x}{1}$ is a ring isomorphism.
4. (Local rings) If $(R, \mathfrak{m})$ is a local ring satisfying the maximal condition, then the ring $R$ has finite length exactly when $\mathfrak{m}^n = \{0\}$ for some positive integer $n$.
5. (Finitely generated algebras over a field) If $k$ is a field and $A$ is a finitely generated commutative $k$-algebra, the following are equivalent: the ring $A$ has finite length; $A$ is finite-dimensional over $k$; $\operatorname{kdim} A = 0$.
6. (Examples) A commutative ring with finitely many elements has finite length. In particular $\mathbb{Z}_n$ does for $n \ge 2$. If $k$ is a field and $f \in k[X]$ is not a constant polynomial, then $k[X]/fk[X]$ has finite length. Fields also have finite length.
:::

## 직관

극대 조건을 갖고 크룰 차원이 $0$인 환은 도형으로 치면 점 몇 개입니다. (1)은 극대 조건 아래에서 "$0$차원"과 "조각이 유한 개"가 같은 말임을 보여 줍니다. (3)은 점이 $r$개이면 환이 점마다의 국소환으로 갈라진다는 말입니다. 점들이 서로 떨어져 있어서 한 점의 이야기가 다른 점에 영향을 주지 않습니다.

점 하나짜리 환이 체일 필요는 없습니다. $k[X]/(X^2)$은 점이 하나이지만 $0$이 아닌 원소 $x$의 제곱이 $0$입니다. 길이는 이렇게 겹친 정도까지 셉니다.

$\mathbb{Z}_{12} \cong \mathbb{Z}_4 \times \mathbb{Z}_3$이 (3)의 가장 작은 예입니다.

## 증명

:::idea
(1)에서 유한 길이이면 $x$의 거듭제곱이 만드는 줄이 멈추고, 정역에서는 그것이 $x$를 가역원으로 만든다. 거꾸로는 앞 항목의 판정이다. (3)은 서로 다른 극대 아이디얼의 거듭제곱이 서로소라는 데서 나온다.
:::

:::hint
(1) $P$가 소 아이디얼이고 $x \notin P$일 때 $R/P$에서 $x, x^2, x^3, \dots$의 배수 전체를 차례로 적어 보세요.
:::

:::hint
(3) $j \ne i$인 $\mathfrak{m}_j^n$을 모두 곱한 아이디얼은 $\mathfrak{m}_i$에 포함되지 않습니다. 그 가운데 $\mathfrak{m}_i$ 밖의 원소를 $\mathfrak{m}_i^n$에 곱하면 무엇이 되나요?
:::

:::proof
**1.** (가)이면 (나)인 것: [[finite-length-criterion|유한 길이의 판정]]의 (1)에 의해 $R$은 극대 조건을 갖는다. $P$가 $R$의 소 아이디얼이고 $x \in R$, $x \notin P$라 하자. 가군의 길이의 (3)에 의해 $R$-가군 $R/P$는 유한 길이이다. 자연수 $j$마다 $N_j = \{x^jr + P : r \in R\}$은 $R/P$의 부분가군이고 $N_{j+1} \subseteq N_j$이므로, 같은 항목의 (6)에 의해 $N_j = N_{j+1}$인 $j$가 있다. $x^j + P \in N_{j+1}$이므로 $x^j - x^{j+1}y \in P$인 $y \in R$이 있다. 곧 $x^j(1 - xy) \in P$이고 $x \notin P$이므로 $1 - xy \in P$이다. 따라서 $x + P$는 몫환 $R/P$의 가역원이다. $R/P$의 $0$이 아닌 모든 원소가 가역원이므로 $R/P$는 체이고, 극대 아이디얼과 소 아이디얼의 (2)에 의해 $P$는 극대 아이디얼이다.

(나)이면 (가)인 것: $R$-가군 $R$은 $1$로 [[generated-submodule|생성된다]]. 유한 길이의 판정의 (2)를 $M = R$에 쓰면 된다.

(나)와 (다)가 같은 것: 극대 조건을 갖는 환에는 소 아이디얼이 있으므로(크룰 차원의 (1)의 (i)) 크룰 차원의 (3)의 (i)과 (ii)에 의한 것이다.

**2.** (1)에 의해 $R$은 극대 조건을 갖고 모든 소 아이디얼은 극대이다. $P$가 소 아이디얼이면 [[minimal-prime-ideals|극소 소 아이디얼]]의 (2)에 의해 $P' \subseteq P$인 극소 소 아이디얼 $P'$이 있고, $P'$이 극대이므로 $P = P'$이다. 따라서 $R$의 소 아이디얼은 모두 극소 소 아이디얼이고, 같은 (2)에 의해 유한 개이며 하나 이상 있다. 같은 항목의 (3)에 의해 $\operatorname{rad} \{0\} = \mathfrak{m}_1 \cap \cdots \cap \mathfrak{m}_r$이고([[radical-of-an-ideal|아이디얼의 근기]]) $(\operatorname{rad} \{0\})^n = \{0\}$인 자연수 $n$이 있다. $\mathfrak{m}_1 \cdots \mathfrak{m}_r \subseteq \operatorname{rad} \{0\}$이므로 결론이 나온다.

**3.** $i \ne j$이면 [[comaximal-ideals|서로소인 아이디얼]]의 (7)에 의해 $\mathfrak{m}_i$와 $\mathfrak{m}_j$는 서로소이다. 같은 항목의 (3)을 되풀이하면 $\mathfrak{m}_i$와 $\mathfrak{m}_j^n$이, 다시 $\mathfrak{m}_i^n$과 $\mathfrak{m}_j^n$이 서로소이다. 따라서 $\mathfrak{m}_1^n, \dots, \mathfrak{m}_r^n$은 쌍마다 서로소이고, 같은 항목의 (2)와 (4)의 (ii)를 써서 $r$에 관한 귀납법으로
$$
\begin{aligned}
\mathfrak{m}_1^n \cap \cdots \cap \mathfrak{m}_r^n &= \mathfrak{m}_1^n \cdots \mathfrak{m}_r^n \\
&= (\mathfrak{m}_1 \cdots \mathfrak{m}_r)^n = \{0\}
\end{aligned}
$$
이다. 둘째 등호는 아이디얼의 유한 곱과 거듭제곱의 (8)의 (iii)을 되풀이한 것이다. [[chinese-remainder-theorem-for-rings|환의 중국인의 나머지 정리]]의 (4)에 의해 진술의 함수는 [[direct-product-of-rings|환의 직곱]] 위로 가는 전사 준동형이고 핵이 $\{0\}$이므로 동형사상이다.

$\mathfrak{m} = \mathfrak{m}_i$로 쓰자. 국소환과 소 아이디얼에서의 분수환의 (6)에 의해 $R/\mathfrak{m}^n$은 국소환이고, 그 가역원이 아닌 원소는 $\mathfrak{m}$의 원소의 잉여류이다. $\lambda : R \to R_{\mathfrak{m}}$이 $\lambda(x) = \frac{x}{1}$인 [[ring-homomorphism|준동형]]이라 하자.

($\operatorname{Ker} \lambda = \mathfrak{m}^n$) $j \ne i$인 모든 $\mathfrak{m}_j^n$의 곱을 $J$라 하자($r = 1$이면 $J = R$이다). $J \subseteq \mathfrak{m}$이면 아이디얼의 유한 곱과 거듭제곱의 (9)에 의해 $\mathfrak{m}_j \subseteq \mathfrak{m}$인 $j \ne i$가 있고, $\mathfrak{m}_j$가 극대이므로 $\mathfrak{m}_j = \mathfrak{m}$이 되어 모순이다. 따라서 $s \in J$이고 $s \notin \mathfrak{m}$인 $s$가 있다. $a \in \mathfrak{m}^n$이면 $sa \in J\mathfrak{m}^n = \{0\}$이므로 [[ring-of-fractions|분수환]]의 (4)의 (i)에 의해 $\lambda(a) = 0$이다. 거꾸로 $\lambda(a) = 0$이면 $ua = 0$인 $u \in R - \mathfrak{m}$이 있다. [[primary-ideal|준소 아이디얼]]의 (2)에 의해 $\mathfrak{m}^n$은 $\mathfrak{m}$-준소이고 $ua \in \mathfrak{m}^n$, $u \notin \mathfrak{m}$이므로 $a \in \mathfrak{m}^n$이다.

(전사) $\frac{a}{t} \in R_{\mathfrak{m}}$, $t \notin \mathfrak{m}$이라 하자. $t + \mathfrak{m}^n$은 $R/\mathfrak{m}^n$의 가역원이므로 $tt' - 1 \in \mathfrak{m}^n = \operatorname{Ker} \lambda$인 $t' \in R$이 있다. $\lambda(t)\lambda(t') = 1$이므로 $\frac{a}{t} = \lambda(a)\lambda(t)^{-1} = \lambda(at')$이다.

[[first-isomorphism-theorem-for-rings|환의 제1 동형 정리]]에 의해 $x + \mathfrak{m}^n$을 $\lambda(x)$로 보내는 함수는 환 동형사상이다.

**4.** 환 $R$이 유한 길이이면 (1)에 의해 모든 소 아이디얼이 극대이고, 국소환의 극대 아이디얼은 $\mathfrak{m}$뿐이므로 (2)에서 $r = 1$, $\mathfrak{m}_1 = \mathfrak{m}$이다. 따라서 $\mathfrak{m}^n = \{0\}$인 $n$이 있다. 거꾸로 $\mathfrak{m}^n = \{0\}$이면 모든 소 아이디얼 $P$에서 $\mathfrak{m}^n \subseteq P$이므로 아이디얼의 유한 곱과 거듭제곱의 (9)에 의해 $\mathfrak{m} \subseteq P$이고 $P = \mathfrak{m}$이다. (1)에 의해 유한 길이이다.

**5.** 유한생성 대수의 (4)에 의해 $A$는 극대 조건을 갖는다. (1)에 의해 유한 길이인 것은 $\operatorname{kdim} A = 0$인 것과 같고, [[dimension-and-algebraic-independence|유한생성 대수의 크룰 차원과 대수적 독립]]의 (5)에 의해 이것은 $A$가 유한차원인 것과 같다.

**6.** 원소가 유한 개인 환 $R$은 극대 조건을 갖고(극대 조건을 갖는 가군과 환의 (3)의 (i)) 크룰 차원의 (2)의 (ii)에 의해 $\operatorname{kdim} R = 0$이다. $k[X]$는 극대 조건을 갖는 [[principal-ideal-domain|주 아이디얼 정역]]이고, $fk[X]$는 $\{0\}$이 아닌 진아이디얼이다. [[permanence-of-the-maximal-condition|극대 조건의 유전]]의 (4)에 의해 $k[X]/fk[X]$는 극대 조건을 갖는다. 그 소 아이디얼은 [[ideals-of-a-quotient-ring|몫환의 극대 아이디얼과 소 아이디얼]]의 (4)와 (2)에 의해 $f$를 원소로 갖는 $k[X]$의 소 아이디얼에서 오고, 크룰 차원의 (2)의 (iii)에 의해 그것들은 극대이다. 체의 아이디얼은 둘뿐이므로 체의 길이는 $1$이다.
:::

## 예시와 반례

:::example[ℤ₁₂ 를 국소환으로 가르기]
$\mathbb{Z}_{12}$의 소 아이디얼은 $2\mathbb{Z}_{12}$와 $3\mathbb{Z}_{12}$입니다. 곱은 $6\mathbb{Z}_{12}$이고 그 제곱은 $36\mathbb{Z}_{12} = \{0\}$이므로 $n = 2$로 잡을 수 있습니다. $(2\mathbb{Z}_{12})^2 = 4\mathbb{Z}_{12}$이고 $(3\mathbb{Z}_{12})^2 = 9\mathbb{Z}_{12} = 3\mathbb{Z}_{12}$이므로 (3)은 $\mathbb{Z}_{12} \cong \mathbb{Z}_4 \times \mathbb{Z}_3$이 됩니다. $2\mathbb{Z}_{12}$에서의 분수환은 $\mathbb{Z}_4$, $3\mathbb{Z}_{12}$에서의 분수환은 $\mathbb{Z}_3$입니다.
:::

:::example[두 곡선이 만나는 점]
$k$가 체이고 $A = k[X, Y]/(Y, Y - X^2)$이라 합시다. $A \cong k[X]/(X^2)$은 $k$ 위에서 $2$차원이고 소 아이디얼이 하나인 국소환입니다. $X$축과 포물선은 원점 하나에서만 만나지만 길이는 $2$입니다. 직선을 $Y = 1$로 바꾸면 $A \cong k[X]/(X^2 - 1)$이고, $2 \ne 0$이면 이것은 $k \times k$로 갈라집니다. 점이 둘이고 길이는 역시 $2$입니다.
:::

:::counterexample[소 아이디얼이 유한 개여도 유한 길이가 아닐 수 있다]
$\mathbb{Z}$의 소 아이디얼 $P = 2\mathbb{Z}$에서의 분수환 $\mathbb{Z}_P$는 소 아이디얼이 $\{0\}$과 $P\mathbb{Z}_P$ 둘뿐입니다. $\{0\}$이 극대가 아니므로 (1)에 의해 유한 길이가 아닙니다. (4)로 보아도 $2^n \ne 0$이므로 극대 아이디얼의 어떤 거듭제곱도 $\{0\}$이 아닙니다.
:::

:::example[유한 길이인 정역]
$R$이 유한 길이인 정역이면 $\{0\}$이 소 아이디얼이므로 극대 아이디얼이고, $R$은 체입니다. 그래서 $\mathbb{Z}$, $k[X]$, 이차 수체의 정수환처럼 체가 아닌 정역은 유한 길이일 수 없습니다.
:::

## 확인 질문

:::check[k[X, Y]/(X², Y³) 은 유한 길이인가? 길이는 얼마인가?]
$k$ 위에서 $X^iY^j$($0 \le i \le 1$, $0 \le j \le 2$)의 잉여류가 기저인 $6$차원 공간이므로 (5)에 의해 유한 길이입니다. 소 아이디얼은 $x$와 $y$를 품으므로 $(x, y)$ 하나이고, 조성열의 조각은 모두 이것으로 나눈 $k$와 동형입니다. 조각마다 $k$ 위에서 $1$차원이므로 길이는 $6$입니다.
:::

:::check[(1)의 (가)에서 (나)로 가는 증명은 유한한 정역이 체라는 증명과 어떻게 닮았는가?]
유한한 정역에서는 $x, x^2, x^3, \dots$이 되풀이되어 $x^i = x^j$를 얻고 소거합니다. 여기서는 원소 대신 $x^j$의 배수 전체가 만드는 줄이 멈춥니다. 멈춘 곳에서 $x^j = x^{j+1}y$를 얻어 같은 소거를 합니다.
:::
