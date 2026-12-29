---
title: 극소 소 아이디얼
title_en: Minimal Prime Ideals
aliases: [아이디얼 위의 극소 소 아이디얼, 극소 소 아이디얼은 유한 개, minimal prime over an ideal, minimal primes]
kind: theorem
field: ring-theory
msc: ["13A15", "13E05"]
level: undergrad
summary: "극대 조건을 갖는 환의 진아이디얼 I 에 대하여, I 를 포함하는 소 아이디얼 가운데 극소인 것은 하나 이상 유한 개이다. I 를 포함하는 소 아이디얼은 모두 그 하나를 포함하고, I 의 근기는 그 교집합이며, 근기의 어떤 거듭제곱은 I 에 든다."
requires: [set, finite-set, subset-of-finite-set, well-ordering-principle, proof-by-contradiction, partial-order, bounds-in-a-partially-ordered-set, ring, integral-domain, ideal, field, prime-number, maximal-and-prime-ideals, product-of-ideals, product-of-finitely-many-ideals, radical-of-an-ideal, polynomial-ring-in-several-variables, substitution-in-several-variables, properties-of-polynomial-rings-in-several-variables, maximal-condition-on-submodules]
proof: full
sources:
  - ref: stacks-project-algebra
    loc: "Noetherian rings 절, lemma-Noetherian-irreducible-components(태그 00FR), algebra.tex:6141–6157; The spectrum of a ring 절, lemma-Zariski-topology(태그 00E0)의 (3)과 (4), algebra.tex:2993–3109; Locally nilpotent ideals 절, lemma-Noetherian-power(태그 00IM), algebra.tex:6306–6323; Jacobson rings 절, example-product-matrices-zero(태그 00GF), algebra.tex:7227–7259"
    checked: original
    note: "00FR 의 진술은 뇌터 환의 극소 소 아이디얼이 유한 개라는 것이다((2)에서 I = {0} 인 경우). 출처는 소 아이디얼 전체의 위상공간이 뇌터 공간이라는 것과 그 기약성분이 유한 개라는 위상의 정리로 증명한다. 이 항목은 위상을 쓰지 않고, 소 아이디얼의 곱이 I 에 든다는 (1)을 극대인 반례를 잡아 먼저 보인다. (2)에서 극소 소 아이디얼이 있다는 것과 마지막 문장은 lemma-Zariski-topology 의 (3), (4)이고, 출처는 환에 조건을 두지 않고 초른의 보조정리를 쓴다. (3)의 둘째 문장은 lemma-Noetherian-power 에서 J 가 I 의 근기인 경우이고, 출처는 J 의 생성원의 거듭제곱을 세어 얻는다. (4)의 (iii)은 00GF 의 첫 부분에서 xy 를 포함하는 k[x, y] 의 극소 소 아이디얼이 (x) 와 (y) 라고 한 것과 같은 대상이고, 예시 '극소가 아닌 소 아이디얼'도 같은 아이디얼을 쓴다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 소 아이디얼을 피하는 논법과 준소 분해의 진술, 예와 반례의 계산을 다시 따졌다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$이 단위원을 갖는 [[ring|가환환]]이고 $I$가 $R$의 진[[ideal|아이디얼]]이라 하자. 소 아이디얼은 [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]의 것, 아이디얼의 유한 곱과 거듭제곱은 [[product-of-finitely-many-ideals|아이디얼의 유한 곱과 거듭제곱]]의 것, 근기는 [[radical-of-an-ideal|아이디얼의 근기]]의 것, 극소 원소는 포함관계에 관한 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 것, 극대 조건은 [[maximal-condition-on-submodules|극대 조건을 갖는 가군과 환]]의 것이다.

**정의.** $I \subseteq P$인 $R$의 소 아이디얼 $P$ 전체의 집합의 극소 원소를 **$I$ 위의 극소 소 아이디얼**(minimal prime ideal over $I$)이라 한다. 곧 $P$가 $I$ 위의 극소 소 아이디얼인 것은 정확히, $P$가 $I$를 포함하는 소 아이디얼이고, $I \subseteq P' \subseteq P$인 소 아이디얼 $P'$은 $P$뿐일 때이다. $\{0\}$ 위의 극소 소 아이디얼을 $R$의 **극소 소 아이디얼**이라 한다.

$R$이 극대 조건을 갖는다고 하자. 다음이 성립한다.

1. (소 아이디얼의 곱) 자연수 $r$과, 모두 $I$를 포함하는 $R$의 소 아이디얼의 열 $P_1, \dots, P_r$이 있어 $P_1 P_2 \cdots P_r \subseteq I$이다. 열에서 같은 것이 되풀이되어도 된다.
2. (유한 개) $I$ 위의 극소 소 아이디얼은 하나 이상 있고 유한 개이다. (1)의 열을 어떻게 잡아도 $I$ 위의 극소 소 아이디얼은 모두 그 열에 나온다. $I \subseteq Q$인 모든 소 아이디얼 $Q$에 대하여, $P \subseteq Q$인 $I$ 위의 극소 소 아이디얼 $P$가 있다.
3. (근기) $\operatorname{rad} I$는 $I$ 위의 극소 소 아이디얼 전체의 교집합이다. 또 $(\operatorname{rad} I)^n \subseteq I$인 자연수 $n$이 있다.
4. (예) 다음에서 (i)의 $D$는 극대 조건을 갖지 않아도 된다.
   - (i) $D$가 [[integral-domain|정역]]이면 $D$의 극소 소 아이디얼은 $\{0\}$ 하나이다.
   - (ii) $n \ge 2$가 정수이면 $n\mathbb{Z}$ 위의 극소 소 아이디얼은 정확히 $n$을 나누는 [[prime-number|소수]] $p$에 대한 $p\mathbb{Z}$이다.
   - (iii) $k$가 [[field|체]]이고 $A = k[X_1, X_2]$이며 $X = X_1$, $Y = X_2$이면([[polynomial-ring-in-several-variables|여러 변수의 다항식환]]), $XA$와 $YA$는 소 아이디얼이고 $XYA$ 위의 극소 소 아이디얼은 정확히 $XA$와 $YA$이다.
:::

:::english
Let $R$ be a commutative ring with identity and $I$ a proper ideal of $R$.

**Definition.** A minimal element of the set of all prime ideals $P$ of $R$ with $I \subseteq P$ is called a **minimal prime ideal over $I$**. That is, $P$ is a minimal prime ideal over $I$ if and only if $P$ is a prime ideal containing $I$ and the only prime ideal $P'$ with $I \subseteq P' \subseteq P$ is $P$. A minimal prime ideal over $\{0\}$ is called a **minimal prime ideal** of $R$.

Suppose $R$ has the maximal condition. The following hold.

1. (Product of primes) There are a positive integer $r$ and a sequence $P_1, \dots, P_r$ of prime ideals of $R$, all containing $I$, with $P_1 P_2 \cdots P_r \subseteq I$. Repetitions are allowed.
2. (Finiteness) There is at least one minimal prime ideal over $I$, and there are only finitely many. For any sequence as in (1), every minimal prime ideal over $I$ occurs in it. For every prime ideal $Q$ with $I \subseteq Q$ there is a minimal prime ideal $P$ over $I$ with $P \subseteq Q$.
3. (Radical) $\operatorname{rad} I$ is the intersection of all minimal prime ideals over $I$, and $(\operatorname{rad} I)^n \subseteq I$ for some positive integer $n$.
4. (Examples) In (i), $D$ need not have the maximal condition.
   - (i) If $D$ is an integral domain, its only minimal prime ideal is $\{0\}$.
   - (ii) If $n \ge 2$ is an integer, the minimal prime ideals over $n\mathbb{Z}$ are exactly the $p\mathbb{Z}$ for primes $p$ dividing $n$.
   - (iii) If $k$ is a field, $A = k[X_1, X_2]$, $X = X_1$ and $Y = X_2$, then $XA$ and $YA$ are prime ideals, and the minimal prime ideals over $XYA$ are exactly $XA$ and $YA$.
:::

## 직관

정수 $n \ge 2$를 나누는 소수는 유한 개이고, 그 소수들을 충분히 여러 번 곱하면 $n$의 배수가 됩니다. 이 정리는 같은 일이 아이디얼에서도 일어난다고 말합니다. $I$를 포함하는 소 아이디얼은 무한히 많을 수 있지만, 그 가운데 더 줄일 수 없는 것은 유한 개이고, 그것들을 여러 번 곱하면 $I$ 안에 들어옵니다.

도형으로 말하면 다음과 같습니다. 식 $XY = 0$의 그래프는 두 직선 $X = 0$과 $Y = 0$을 합친 것입니다. 두 직선이 극소 소 아이디얼 $XA$, $YA$에 해당합니다. 직선 위의 점에 해당하는 소 아이디얼도 $XYA$를 포함하지만, 그것은 점이 놓인 직선의 소 아이디얼보다 큽니다. 도형이 작을수록 아이디얼은 크므로, 극소 소 아이디얼은 가장 큰 조각에 해당합니다.

유한성은 (1)에서 나옵니다. 소 아이디얼 $Q$가 곱 $P_1 \cdots P_r$을 포함하면 그 인수 가운데 하나를 포함하므로, $I$ 위의 소 아이디얼은 모두 유한한 목록 $P_1, \dots, P_r$의 어느 것 위에 놓입니다. (1) 자체는 극대 조건으로 증명합니다. 반례 가운데 극대인 $I$는 소 아이디얼일 수 없으므로 $ab \in I$인 두 원소 $a, b \notin I$를 주고, $I$에 $a$를 넣은 것과 $b$를 넣은 것은 더 크므로 반례가 아닙니다.

## 증명

:::idea
(1)은 반례 가운데 극대인 $I$를 잡고 $ab \in I$, $a, b \notin I$인 두 원소로 $I$보다 큰 두 진아이디얼을 만든다. (2)와 (3)은 소 아이디얼이 유한 곱을 포함하면 인수 하나를 포함한다는 것에서 나온다.
:::

:::hint
$(I + aR)(I + bR)$은 $ab \in I$일 때 어디에 포함되는가?
:::

:::hint
$I + aR = R$이라면 $b$를 $I$의 원소로 쓸 수 있다.
:::

:::proof
**1.** (1)의 결론이 성립하지 않는 진아이디얼 전체의 집합이 공집합이 아니라고 하고, 극대 원소 $I$를 잡자. $I$가 소 아이디얼이면 $r = 1$, $P_1 = I$로 결론이 성립하므로 $I$는 소 아이디얼이 아니다. $I$는 진아이디얼이므로 $ab \in I$, $a \notin I$, $b \notin I$인 $a, b \in R$이 있다. $I_1 = I + aR$, $I_2 = I + bR$로 두면 둘 다 $I$를 포함하고 $I$와 다르다. $I_1 = R$이라면 $1 = x + ra$인 $x \in I$, $r \in R$이 있어 $b = bx + rab \in I$가 되므로 $I_1$은 진아이디얼이다. 같은 까닭으로 $I_2$도 진아이디얼이다. $I$가 극대이므로 $I_1$과 $I_2$에서는 결론이 성립한다. 곧 $I_1$을 포함하는 소 아이디얼의 열 $P_1, \dots, P_s$와 $I_2$를 포함하는 소 아이디얼의 열 $P_{s+1}, \dots, P_r$이 있어 $P_1 \cdots P_s \subseteq I_1$, $P_{s+1} \cdots P_r \subseteq I_2$이다. $x, y \in I$, $c, d \in R$이면
$$
\begin{aligned}
&(x + ac)(y + bd) \\
&\quad = x(y + bd) + acy + abcd \in I
\end{aligned}
$$
이므로 [[product-of-ideals|아이디얼의 곱]]의 (1)에 의해 $I_1I_2 \subseteq I$이다. [[product-of-finitely-many-ideals|아이디얼의 유한 곱과 거듭제곱]]의 (4)와 (6)의 (i)에 의해
$$
\begin{aligned}
P_1 \cdots P_r &= (P_1 \cdots P_s)(P_{s+1} \cdots P_r) \\
&\subseteq I_1I_2 \subseteq I
\end{aligned}
$$
이고, 모든 $P_j$는 $I$를 포함한다. 이것은 $I$가 반례라는 것에 어긋난다.

**2.** (1)의 열 $P_1, \dots, P_r$을 하나 잡는다. $Q$가 $I \subseteq Q$인 소 아이디얼이면 $P_1 \cdots P_r \subseteq Q$이므로, 아이디얼의 유한 곱과 거듭제곱의 (9)에 의해 $P_i \subseteq Q$인 $i$가 있다. $Q$가 $I$ 위의 극소 소 아이디얼이면 $I \subseteq P_i \subseteq Q$에서 $Q = P_i$이다. 따라서 극소 소 아이디얼은 모두 열에 나오고 유한 개이다.

$Q$가 $I \subseteq Q$인 아무 소 아이디얼이라 하자. $P_i \subseteq Q$인 번호 $i$ 가운데 집합 $\{j : P_j \subseteq P_i\}$의 원소의 개수가 가장 작은 것을 [[well-ordering-principle|정렬 원리]]로 잡는다. 이 $P_i$가 $I$ 위의 극소 소 아이디얼임을 보인다. $P'$이 $I \subseteq P' \subseteq P_i$인 소 아이디얼이라 하자. 앞에서 보인 것에 의해 $P_l \subseteq P'$인 $l$이 있다. $P_l \subseteq P_i \subseteq Q$이고, $P_j \subseteq P_l$이면 $P_j \subseteq P_i$이므로 $\{j : P_j \subseteq P_l\} \subseteq \{j : P_j \subseteq P_i\}$이다. $i$를 고른 방법과 [[subset-of-finite-set|유한집합의 부분집합]]의 (1), (2)에 의해 두 집합은 같고, $i$가 뒤의 집합에 속하므로 $P_i \subseteq P_l$이다. 따라서 $P_i \subseteq P_l \subseteq P' \subseteq P_i$이고 $P' = P_i$이다.

$I$를 포함하는 소 아이디얼은 $P_1$과 같이 적어도 하나 있으므로 극소 소 아이디얼도 적어도 하나 있다.

**3.** 극소 소 아이디얼 전체의 교집합을 $K$라 하자. $P$가 $I \subseteq P$인 소 아이디얼이면 [[radical-of-an-ideal|아이디얼의 근기]]의 (2)와 (4)에 의해 $\operatorname{rad} I \subseteq P$이므로 $\operatorname{rad} I \subseteq K$이다. $x \in K$라 하고 (1)의 열을 잡자. (2)에 의해 $P_j$마다 $P_j$에 포함되는 극소 소 아이디얼이 있으므로 모든 $j$에서 $x \in P_j$이고, 아이디얼의 유한 곱과 거듭제곱의 (3)에 의해 $x^r \in P_1 \cdots P_r \subseteq I$이다. 따라서 $x \in \operatorname{rad} I$이고 $K = \operatorname{rad} I$이다. 모든 $j$에서 $\operatorname{rad} I \subseteq P_j$이므로 같은 항목의 (6)의 (i)에 의해 $(\operatorname{rad} I)^r \subseteq P_1 \cdots P_r \subseteq I$이다.

**4.** (i) [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]의 (6)에 의해 $\{0\}$은 $D$의 소 아이디얼이고 모든 아이디얼에 포함된다.

(ii) 극대 아이디얼과 소 아이디얼의 (7)에 의해 $\mathbb{Z}$의 소 아이디얼은 $\{0\}$과 소수 $p$에 대한 $p\mathbb{Z}$이다. $n \ne 0$이므로 $\{0\}$은 $n\mathbb{Z}$를 포함하지 않고, $n\mathbb{Z} \subseteq p\mathbb{Z}$인 것은 정확히 $p$가 $n$을 나눌 때이다. 같은 (7)의 (i)에 의해 $p\mathbb{Z}$는 극대 아이디얼이므로, 서로 다른 두 소수에 대한 $p\mathbb{Z}$, $q\mathbb{Z}$는 한쪽이 다른 쪽을 포함하지 않는다. 따라서 이들은 모두 극소이다.

(iii) [[substitution-in-several-variables|여러 변수의 다항식에 값 대입하기]]의 (8)의 (i)에 의해 $X$를 $0$으로, $Y$를 $Y$로, 상수를 그 상수로 보내는 환 준동형 $\varepsilon : A \to A$가 있다. $f \in A$를 단항식의 일차결합으로 쓰면 $\varepsilon(f)$는 $X$의 지수가 $0$인 항만 남긴 것이다. 따라서 $\varepsilon(f) = 0$인 것은 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]의 (5)의 (ii)와 (iii)에 의해 정확히 $f$의 받침의 모든 지수에서 $X$의 지수가 $1$ 이상일 때이고, 그 (7)에 의해 정확히 $f \in XA$일 때이다. [[properties-of-polynomial-rings-in-several-variables|여러 변수의 다항식환이 물려받는 성질]]의 (1)에 의해 $A$는 정역이므로 $\varepsilon(fg) = 0$이면 $\varepsilon(f) = 0$이거나 $\varepsilon(g) = 0$이고, $\varepsilon(1) = 1 \ne 0$이다. 따라서 $XA$는 소 아이디얼이다. $X$와 $Y$의 자리를 바꾸면 $YA$도 소 아이디얼이다. $Q$가 $XY \in Q$인 소 아이디얼이면 $X \in Q$이거나 $Y \in Q$이므로 $XA \subseteq Q$이거나 $YA \subseteq Q$이다. $XA$와 $YA$는 $XYA$를 포함하고, $X \notin YA$, $Y \notin XA$이므로 서로 포함하지 않는다. 따라서 극소인 것은 정확히 이 둘이다.
:::

## 예시와 반례

:::example[12 의 배수에서 곱과 거듭제곱]
$R = \mathbb{Z}$, $I = 12\mathbb{Z}$이면 극소 소 아이디얼은 $2\mathbb{Z}$와 $3\mathbb{Z}$이고 $\operatorname{rad} I = 2\mathbb{Z} \cap 3\mathbb{Z} = 6\mathbb{Z}$입니다. (1)의 열로 $2\mathbb{Z}$, $2\mathbb{Z}$, $3\mathbb{Z}$를 쓰면 곱은 $12\mathbb{Z}$입니다. 되풀이 없이 $2\mathbb{Z}$, $3\mathbb{Z}$만 쓰면 곱이 $6\mathbb{Z}$여서 $12\mathbb{Z}$에 포함되지 않습니다. (3)의 $n$은 $2$로 충분합니다. $(6\mathbb{Z})^2 = 36\mathbb{Z} \subseteq 12\mathbb{Z}$이기 때문입니다.
:::

:::example[극소가 아닌 소 아이디얼]
$A = k[X, Y]$에서 $XA + YA$는 $X$와 $Y$를 모두 $0$으로 보내는 대입 준동형 $A \to k$의 핵이므로 극대 아이디얼이고, $XYA$를 포함합니다. 그러나 $XA$를 포함하고 $XA$와 다르므로 $XYA$ 위의 극소 소 아이디얼이 아닙니다.
:::

:::counterexample[곱이 I 에 드는 열에 극소가 아닌 것도 나온다]
$A = k[X, Y]$와 $I = XYA$를 봅시다. 열 $XA$, $YA$, $XA + YA$의 곱도 $I$에 포함되고 세 소 아이디얼 모두 $I$를 포함합니다. 이 열에는 극소가 아닌 $XA + YA$가 들어 있습니다. (2)는 극소 소 아이디얼이 모두 열에 나온다고만 하고, 열에 나오는 것이 모두 극소라고는 하지 않습니다.
:::

## 확인 질문

:::check[극소 소 아이디얼이 하나뿐이면 그것은 근기와 같은가?]
같습니다. (3)에서 교집합이 하나의 소 아이디얼의 교집합이기 때문입니다. 예를 들어 $\mathbb{Z}$에서 $8\mathbb{Z}$ 위의 극소 소 아이디얼은 $2\mathbb{Z}$ 하나이고 $\operatorname{rad}(8\mathbb{Z}) = 2\mathbb{Z}$입니다.
:::

:::check[정역에서 영이 아닌 아이디얼 위의 극소 소 아이디얼이 영 아이디얼일 수 있는가?]
없습니다. $I$ 위의 극소 소 아이디얼은 $I$를 포함해야 하는데 $\{0\}$은 $\{0\}$만 포함합니다. "$R$의 극소 소 아이디얼"과 "$I$ 위의 극소 소 아이디얼"은 $I = \{0\}$일 때만 같은 말입니다.
:::
