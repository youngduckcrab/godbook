---
title: 강정규화하는 항
title_en: Strongly Normalizing Term
aliases: [강정규화, 강정규화하는 원소, 끝나는 관계, 축약 높이, 유한 갈래, SN, strongly normalizing, strong normalization, terminating relation, finitely branching relation]
kind: definition
field: logic-foundations
msc: ["68Q42", "03B40"]
level: undergrad
summary: 한 원소에서 나가는 걸음의 열의 길이에 상한이 있을 때 그 원소가 강정규화한다고 하고, 가장 긴 열의 길이를 축약 높이라 한다. 축약 높이에 대한 귀납과, 갈래가 유한할 때 이 정의가 끝없는 열이 없다는 것과 같다는 것을 보인다. 베타 축약에서는 추상화, 적용, 대입과 강정규화의 관계를 정리한다.
requires: [confluence-of-a-relation, relation, finite-set, well-ordering-principle, strong-induction, mathematical-induction, recursion-theorem, injective-surjective-bijective, countably-infinite-set, lambda-term, renaming-and-simultaneous-substitution, named-abstraction, beta-reduction, church-rosser-theorem, beta-normal-form]
sources:
  - ref: selinger-lambda-calculus
    loc: "7.1절 Definitions, p.71–72"
    checked: original
    note: "출처는 끝없는 축약의 열이 없는 항을 강정규화하는 항이라 하고, 정규형에 닿는 항을 약정규화하는 항이라 한다. 이 항목은 열의 길이에 상한이 있다는 것으로 정의하고, (6)과 (7)의 (i)에서 베타 축약에서는 두 정의가 같다는 것을 증명한다. p.72 의 예 가운데 Ω 와 (λx.y)Ω 가 (7)의 (vii)에 해당하고, 정규형이 모두 강정규화한다는 것은 (3)의 일부이다."
  - ref: cslib-lean
    loc: "Cslib/Foundations/Relation/Defs.lean:114–120; Cslib/Foundations/Relation/Termination.lean:31–78; Cslib/Languages/LambdaCalculus/LocallyNameless/Untyped/StrongNorm.lean:33–116"
    checked: original
    note: "출처의 SN 은 모든 다음 원소가 SN 이면 SN 이라는 귀납적 정의이다. 이 항목의 (2)는 갈래가 유한할 때 그 조건을 증명한다. Termination.lean 의 SN.of_rel 이 (1)의 앞부분, SN.normalizable 이 (3)의 둘째 문장, SN.iff_isEmpty_chain 은 출처의 SN 이 끝없는 열이 없다는 것과 같다는 진술로 (6)에 대응한다. StrongNorm.lean 의 sn_app_left 와 sn_app_right 는 (7)의 (iv)의 앞부분, sn_neutral 은 (vi)에서 머리가 변수일 때의 한 방향이고, sn_abs 는 M 에 N 을 넣은 항이 강정규화하면 λM 도 강정규화한다는 것으로 (v)와 (iii)을 이은 것이다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 작은 항 전수 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$A$가 집합이고 $\to$가 $A$ 위의 [[relation|관계]]라 하자. $\to^n$, $\twoheadrightarrow$, 정규형, "정규형을 갖는다"는 [[confluence-of-a-relation|합류하는 관계]]의 것이다. $a$, $b$는 $A$의 원소이고 $n$, $k$는 $0$ 이상인 정수이다.

**강정규화.** $a \to^n b$인 $b$가 있을 때마다 $n \le c$인 정수 $c$가 있으면 $a$가 $\to$에 대해 **강정규화한다**(strongly normalizing)고 한다. 곧 $a$에서 시작하는 $\to$의 열의 길이에 상한이 있다는 것이다. $a \to^0 a$이므로 그런 길이의 집합은 공집합이 아니고, 상한이 있으면 [[well-ordering-principle|정렬 원리]]의 (나)에 의해 최대 원소가 있다. 이것을 $a$의 **축약 높이**라 하고 $h(a)$로 쓴다. $A$의 모든 원소가 강정규화하면 $\to$가 **끝난다**(terminating)고 한다.

**유한 갈래.** 모든 $a$에서 집합 $\{b \in A : a \to b\}$가 [[finite-set|유한집합]]이면 $\to$의 갈래가 유한하다(finitely branching)고 한다.

**끝없는 열.** 모든 자연수 $n$에서 $f(n) \to f(n + 1)$이고 $f(1) = a$인 함수 $f : \mathbb{N} \to A$를 $a$에서 시작하는 **끝없는 $\to$의 열**이라 한다.

다음이 성립한다.

1. (걸음을 따라 낮아진다) $a$가 강정규화하고 $a \to^n b$이면 $b$도 강정규화하고 $h(b) + n \le h(a)$이다. 특히 $a \to b$이면 $h(b) < h(a)$이다.
2. (다음 원소에서 읽기) $\to$의 갈래가 유한하면, $a$가 강정규화하는 것은 정확히 $a \to b$인 모든 $b$가 강정규화할 때이다. 이때 $a$가 정규형이 아니면 $h(a)$는 $a \to b$인 $b$의 $h(b) + 1$ 가운데 가장 큰 것이다.
3. (정규형) $a$가 정규형인 것은 정확히 $a$가 강정규화하고 $h(a) = 0$일 때이다. 강정규화하는 원소는 정규형을 갖는다.
4. (강정규화에 대한 귀납) $T \subseteq A$가 다음을 만족하면 강정규화하는 원소는 모두 $T$의 원소이다. $a$가 강정규화하고 $a \to b$인 모든 $b$가 $T$의 원소이면 $a \in T$이다.
5. (옮기기) $\to'$이 집합 $B$ 위의 관계이고 함수 $f : A \to B$가 $a \to b$일 때마다 $f(a) \to' f(b)$를 만족한다고 하자. $f(a)$가 $\to'$에 대해 강정규화하면 $a$는 $\to$에 대해 강정규화하고 $h(a) \le h(f(a))$이다.
6. (끝없는 열) $a$가 강정규화하면 $a$에서 시작하는 끝없는 $\to$의 열은 없다. $\to$의 갈래가 유한하고 $A$에서 $\mathbb{N}$으로의 [[injective-surjective-bijective|단사]]가 있으면 거꾸로도 성립한다.
7. (베타 축약) $\to_\beta$에 대해 강정규화하는 [[lambda-term|람다 항]]을 **강정규화하는 항**이라 하고 그 전체의 집합을 $\mathrm{SN}$으로 쓴다. $\to_\beta$, $\twoheadrightarrow_\beta$, $\boldsymbol{\Omega}$는 [[beta-reduction|베타 축약]]의 것, 베타 정규형은 [[beta-normal-form|베타 정규형]]의 것, $\operatorname{ren}_\xi$, $\operatorname{sub}_\sigma$, $M[N]$은 [[renaming-and-simultaneous-substitution|이름 바꾸기와 동시 대입]]의 것, $\mathsf{I}$, $\mathsf{K}$는 [[named-abstraction|이름 있는 추상화]]의 것이다. $M$, $N$과 첨자를 붙인 것은 항이다.
   - (i) $\to_\beta$의 갈래는 유한하다. $M \in \mathrm{SN}$인 것은 정확히 $M \to_\beta M'$인 모든 $M'$이 $\mathrm{SN}$의 원소일 때이고, 또 정확히 $M$에서 시작하는 끝없는 $\to_\beta$의 열이 없을 때이다.
   - (ii) $M \in \mathrm{SN}$이고 $M \twoheadrightarrow_\beta M'$이면 $M' \in \mathrm{SN}$이다. $M \in \mathrm{SN}$이면 $M$은 베타 정규형을 정확히 하나 갖는다.
   - (iii) $\lambda M \in \mathrm{SN}$인 것은 정확히 $M \in \mathrm{SN}$일 때이고, 이때 $h(\lambda M) = h(M)$이다.
   - (iv) $MN \in \mathrm{SN}$이면 $M, N \in \mathrm{SN}$이고 $h(M) + h(N) \le h(MN)$이다.
   - (v) 어떤 대입 $\sigma$에서 $\operatorname{sub}_\sigma(M) \in \mathrm{SN}$이면 $M \in \mathrm{SN}$이다. 특히 $M[N] \in \mathrm{SN}$이면 $M \in \mathrm{SN}$이다. 이름 바꾸기 $\xi$에서 $\operatorname{ren}_\xi(M) \in \mathrm{SN}$인 것은 정확히 $M \in \mathrm{SN}$일 때이다.
   - (vi) $a$가 원자 항이면, $aN_1 \cdots N_k \in \mathrm{SN}$인 것은 정확히 모든 $N_i$가 $\mathrm{SN}$의 원소일 때이고, 이때 $h(aN_1 \cdots N_k) = h(N_1) + \cdots + h(N_k)$이다($k = 0$이면 $0$).
   - (vii) $\boldsymbol{\Omega}$와 $\mathsf{K}\mathsf{I}\boldsymbol{\Omega}$는 $\mathrm{SN}$의 원소가 아니다. $\mathsf{K}\mathsf{I}\boldsymbol{\Omega}$는 베타 정규형을 갖는다.
:::

:::english
Let $A$ be a set and $\to$ a relation on $A$. $\to^n$, $\twoheadrightarrow$, normal forms and "has a normal form" are as in "confluent relation". $a$, $b$ are elements of $A$ and $n$, $k$ are integers that are at least $0$.

**Strong normalization.** If there is an integer $c$ such that $n \le c$ whenever $a \to^n b$ for some $b$, we say that $a$ is **strongly normalizing** for $\to$. In other words, the lengths of the $\to$-sequences starting at $a$ are bounded above. Since $a \to^0 a$, the set of these lengths is not empty, and if it is bounded above it has a greatest element by part 4 of the well-ordering principle. This element is called the **reduction height** of $a$ and written $h(a)$. If every element of $A$ is strongly normalizing, we say that $\to$ is **terminating**.

**Finite branching.** If the set $\{b \in A : a \to b\}$ is finite for every $a$, we say that $\to$ is finitely branching.

**Infinite sequences.** A function $f : \mathbb{N} \to A$ with $f(1) = a$ and $f(n) \to f(n + 1)$ for every natural number $n$ is called an **infinite $\to$-sequence** starting at $a$.

The following hold.

1. (The height drops along steps) If $a$ is strongly normalizing and $a \to^n b$, then $b$ is strongly normalizing and $h(b) + n \le h(a)$. In particular, if $a \to b$ then $h(b) < h(a)$.
2. (Reading from the next elements) If $\to$ is finitely branching, then $a$ is strongly normalizing exactly when every $b$ with $a \to b$ is. In this case, if $a$ is not a normal form, then $h(a)$ is the greatest of the numbers $h(b) + 1$ over all $b$ with $a \to b$.
3. (Normal forms) $a$ is a normal form exactly when $a$ is strongly normalizing and $h(a) = 0$. Every strongly normalizing element has a normal form.
4. (Induction on strong normalization) If $T \subseteq A$ satisfies the following, then every strongly normalizing element belongs to $T$: whenever $a$ is strongly normalizing and every $b$ with $a \to b$ belongs to $T$, then $a \in T$.
5. (Transfer) Let $\to'$ be a relation on a set $B$ and let $f : A \to B$ be a function such that $f(a) \to' f(b)$ whenever $a \to b$. If $f(a)$ is strongly normalizing for $\to'$, then $a$ is strongly normalizing for $\to$ and $h(a) \le h(f(a))$.
6. (Infinite sequences) If $a$ is strongly normalizing, there is no infinite $\to$-sequence starting at $a$. The converse holds if $\to$ is finitely branching and there is an injection from $A$ to $\mathbb{N}$.
7. (Beta reduction) A lambda term that is strongly normalizing for $\to_\beta$ is called a **strongly normalizing term**, and the set of all of them is written $\mathrm{SN}$. $\to_\beta$, $\twoheadrightarrow_\beta$ and $\boldsymbol{\Omega}$ are as in "beta reduction", beta normal forms are as in "beta normal form", $\operatorname{ren}_\xi$, $\operatorname{sub}_\sigma$ and $M[N]$ are as in "renaming and simultaneous substitution", and $\mathsf{I}$, $\mathsf{K}$ are as in "named abstraction". $M$, $N$, with or without subscripts, are terms.
   - (i) $\to_\beta$ is finitely branching. $M \in \mathrm{SN}$ exactly when every $M'$ with $M \to_\beta M'$ belongs to $\mathrm{SN}$, and also exactly when there is no infinite $\to_\beta$-sequence starting at $M$.
   - (ii) If $M \in \mathrm{SN}$ and $M \twoheadrightarrow_\beta M'$, then $M' \in \mathrm{SN}$. If $M \in \mathrm{SN}$, then $M$ has exactly one beta normal form.
   - (iii) $\lambda M \in \mathrm{SN}$ exactly when $M \in \mathrm{SN}$, and then $h(\lambda M) = h(M)$.
   - (iv) If $MN \in \mathrm{SN}$, then $M, N \in \mathrm{SN}$ and $h(M) + h(N) \le h(MN)$.
   - (v) If $\operatorname{sub}_\sigma(M) \in \mathrm{SN}$ for some substitution $\sigma$, then $M \in \mathrm{SN}$. In particular, if $M[N] \in \mathrm{SN}$ then $M \in \mathrm{SN}$. For a renaming $\xi$, $\operatorname{ren}_\xi(M) \in \mathrm{SN}$ exactly when $M \in \mathrm{SN}$.
   - (vi) If $a$ is an atomic term, then $aN_1 \cdots N_k \in \mathrm{SN}$ exactly when every $N_i$ belongs to $\mathrm{SN}$, and then $h(aN_1 \cdots N_k) = h(N_1) + \cdots + h(N_k)$ (which is $0$ for $k = 0$).
   - (vii) $\boldsymbol{\Omega}$ and $\mathsf{K}\mathsf{I}\boldsymbol{\Omega}$ do not belong to $\mathrm{SN}$. $\mathsf{K}\mathsf{I}\boldsymbol{\Omega}$ has a beta normal form.
:::

## 직관

산에서 내려오는 길을 생각해 봅시다. 갈림길이 많더라도 어느 길로 가든 $100$걸음 안에 바닥에 닿는다면, 길을 고르는 데 마음 쓸 필요가 없습니다. 강정규화는 이렇게 어느 길로 가도 걸음 수에 상한이 있다는 뜻이고, 축약 높이는 가장 멀리 돌아가는 길의 걸음 수입니다. 한 걸음 내려올 때마다 높이가 적어도 $1$씩 줄어듭니다.

정규형을 갖는다는 것은 이보다 약합니다. 바닥에 닿는 길이 하나 있다는 것뿐이어서, 잘못 고르면 끝나지 않을 수 있습니다. $\mathsf{K}\mathsf{I}\boldsymbol{\Omega}$가 그런 항입니다.

"끝없는 열이 없다"로 강정규화를 정의하기도 합니다. 상한이 있으면 끝없는 열은 물론 없습니다. 거꾸로는 조심해야 합니다. 첫걸음의 갈래가 끝없이 많으면, 열이 모두 유한해도 얼마든지 긴 열이 있을 수 있습니다. 베타 축약에서는 한 항에서 나가는 걸음이 유한 개이므로 두 정의가 같고, 그것이 (6)과 (7)의 (i)입니다. 이 단원에서 상한으로 정의한 까닭은 높이라는 수가 바로 생겨서, 그 수에 대한 귀납법을 쓸 수 있기 때문입니다.

(7)은 부품과 전체의 관계입니다. 전체가 강정규화하면 부품도 그렇습니다. 부품에서 끝나지 않는 축약을 하면 전체에서도 끝나지 않기 때문입니다. 반대로 부품이 모두 강정규화해도 적용한 결과는 그렇지 않을 수 있습니다. 뒤에 나올 정리의 어려움이 여기에 있습니다.

## 성질의 증명

:::idea
길이가 $n + 1$인 열은 첫걸음과 길이가 $n$인 열로 나뉩니다. 여러 성질이 이 나눔에서 나옵니다.
:::

:::hint
(2)에서는 유한 개의 다음 원소의 높이에 공통의 상한을 잡습니다. (4)는 $h(a)$에 대한 강한 귀납법입니다.
:::

:::hint
(6)의 거꾸로는 대우로 봅니다. 강정규화하지 않는 원소에는 강정규화하지 않는 다음 원소가 있고, 그 가운데 번호가 가장 작은 것으로 갑니다.
:::

:::proof
합류하는 관계의 진술을 "관계의 (1)"처럼, 베타 축약의 진술을 "베타의 (1)"처럼 인용한다. $L(a)$를 $a \to^n b$인 $b$가 있는 $n$ 전체의 집합이라 하자. $a$가 강정규화하는 것은 정확히 $L(a)$가 위로 유계일 때이고, 이때 $h(a)$는 $L(a)$의 최대 원소이다.

**(1)** $b \to^m c$이면 관계의 (1)에 의해 $a \to^{n+m} c$이므로 $n + m \le h(a)$이다. 곧 $L(b)$의 모든 원소 $m$이 $h(a) - n$ 이하이다. 따라서 $b$는 강정규화하고 $h(b) \le h(a) - n$이다. $a \to b$이면 $n = 1$이다.

**(2)** $a$가 강정규화하면 (1)에 의해 다음 원소도 모두 그렇다. 거꾸로 $a \to b$인 모든 $b$가 강정규화한다고 하자. 먼저 $a \to b$인 모든 $b$에서 $h(b) \le c$인 정수 $c \ge 0$이 있다. $a \to b$인 $b$ 전체를 $b_1, \dots, b_k$로 적으면 $c = h(b_1) + \cdots + h(b_k)$가 그렇다. 높이가 모두 $0$ 이상이기 때문이다($k = 0$이면 $c = 0$). $n \in L(a)$이고 $n \ge 1$이면 관계의 (1)에 의해 $a \to b$이고 $n - 1 \in L(b)$인 $b$가 있으므로 $n \le h(b) + 1 \le c + 1$이다. 그러므로 $L(a)$는 위로 유계이다.

$a$가 정규형이 아니면, $a \to b$인 $b$의 $h(b) + 1$ 전체의 집합은 공집합이 아니고 $c + 1$ 이하이므로 최대 원소 $m$이 있다. 위에서 $L(a)$의 $1$ 이상인 원소는 모두 $m$ 이하이고 $m \ge 1$이므로 $h(a) \le m$이다. $m = h(b) + 1$인 $b$에서 (1)에 의해 $m \le h(a)$이다.

**(3)** $a$가 정규형이면 관계의 (4)에 의해 $L(a)$에 $1$ 이상인 수가 없다. $n \ge 1$이고 $a \to^n b$이면 첫걸음이 있기 때문이다. 그러므로 $L(a) = \{0\}$이고 $h(a) = 0$이다. 거꾸로 $h(a) = 0$이면 $1 \notin L(a)$이므로 $a$는 정규형이다. $a$가 강정규화하면 $a \to^{h(a)} b$인 $b$를 잡는다. $b \to c$이면 $h(a) + 1 \in L(a)$가 되어 모순이므로 $b$는 정규형이다.

**(4)** "강정규화하고 $h(a) = n$인 $a$는 모두 $T$의 원소이다"를 $n \ge 0$에 대한 [[strong-induction|강한 귀납법]]으로 보인다. $n$보다 작은 높이에서 성립한다고 하고 $h(a) = n$이라 하자. $a \to b$이면 (1)에 의해 $b$는 강정규화하고 $h(b) < n$이므로 $b \in T$이다. 가정에 의해 $a \in T$이다. $n = 0$이면 $a \to b$인 $b$가 없으므로 같은 논증이 귀납 가정 없이 성립한다.

**(5)** 관계의 (5)에 의해 $a \to^n b$이면 $f(a) \to'^n f(b)$이다. 그러므로 $n \le h(f(a))$이다.

**(6)** $f$가 $a$에서 시작하는 끝없는 열이면 모든 $n \ge 0$에서 $a \to^n f(n + 1)$이므로 $L(a)$는 위로 유계가 아니다.

거꾸로 갈래가 유한하고 $g : A \to \mathbb{N}$이 단사이며 $a$가 강정규화하지 않는다고 하자. 강정규화하지 않는 원소 전체의 집합을 $X$라 하자. $x \in X$이면 (2)에 의해 $x \to y$인 $y \in X$가 있다. 그런 $y$의 $g(y)$ 전체의 집합은 $\mathbb{N}$의 공집합이 아닌 부분집합이므로 정렬 원리의 (2)에 의해 최소 원소가 있고, $g$가 단사이므로 그 값을 갖는 $y$는 하나뿐이다. 이것을 $r(x)$라 하면 [[recursion-theorem|재귀 정리]]의 (1)에 의해 $r : X \to X$는 함수이고 $x \to r(x)$이다. 재귀 정리에 의해 $f(1) = a$, $f(n + 1) = r(f(n))$인 함수 $f : \mathbb{N} \to X$가 있고, 이것은 $a$에서 시작하는 끝없는 열이다.

**(7)** (i) 갈래가 유한한 것은 베타의 (7)이다. 둘째 문장의 앞부분은 (2)이다. 람다 항의 (5)에 의해 $\Lambda$는 [[countably-infinite-set|가산 무한]]이므로 $\mathbb{N}$에서 $\Lambda$로의 전단사가 있고, 그 역함수가 $\Lambda$에서 $\mathbb{N}$으로의 단사이다. 뒷부분은 (6)이다.

(ii) 첫 문장은 (1)이다. (3)에 의해 베타 정규형을 갖고, [[church-rosser-theorem|처치–로서 정리]]의 (2)에 의해 그것은 많아야 하나이다.

(iii) 베타의 (3)에 의해 $\lambda M$에서 시작하는 길이 $n$인 열이 있는 것은 정확히 $M$에서 시작하는 길이 $n$인 열이 있을 때이다. 곧 $L(\lambda M) = L(M)$이다.

(iv) $M \to_\beta^m M'$이고 $N \to_\beta^n N'$이면 베타의 (1)과 관계의 (5)에 의해 $MN \to_\beta^m M'N \to_\beta^n M'N'$이므로 $m + n \in L(MN)$이다. $n = 0$으로 두면 $L(M)$이, $m = 0$으로 두면 $L(N)$이 $h(MN)$ 이하의 수로만 되어 있다. $m = h(M)$, $n = h(N)$으로 두면 부등식을 얻는다.

(v) 베타의 (4)의 (i)에 의해 $M \to_\beta M'$이면 $\operatorname{sub}_\sigma(M) \to_\beta \operatorname{sub}_\sigma(M')$이므로 (5)를 쓴다. $M[N]$은 대입한 항이다. 베타의 (5)에 의해 $L(\operatorname{ren}_\xi(M)) = L(M)$이다.

(vi) $aN_1 \cdots N_k \in \mathrm{SN}$이면 $aN_1 \cdots N_k = (aN_1 \cdots N_{k-1})N_k$이므로 (iv)를 $k$번 써서 모든 $N_i$가 $\mathrm{SN}$의 원소이다. 거꾸로 모든 $N_i \in \mathrm{SN}$이라 하자. 베타의 (3)에 의해 $aN_1 \cdots N_k$에서 나가는 걸음은 인수 하나에서의 걸음이고 결과는 다시 $aN_1' \cdots N_k'$ 꼴이다. 따라서 $n$에 대한 [[mathematical-induction|귀납법]]으로, $aN_1 \cdots N_k \to_\beta^n P$이면 $P = aN_1' \cdots N_k'$이고 $N_i \to_\beta^{n_i} N_i'$이며 $n_1 + \cdots + n_k = n$인 $N_i'$과 $n_i$가 있다. 그러므로 $n \le h(N_1) + \cdots + h(N_k)$이다. $N_1$에서 길이 $h(N_1)$인 열을, 이어서 $N_2$에서 길이 $h(N_2)$인 열을 차례로 가면 이 값이 얻어진다.

(vii) 베타의 (10)에 의해 $\boldsymbol{\Omega} \to_\beta \boldsymbol{\Omega}$이므로 모든 $n$에서 $\boldsymbol{\Omega} \to_\beta^n \boldsymbol{\Omega}$이고 $L(\boldsymbol{\Omega})$는 위로 유계가 아니다. (iv)에 의해 $(\mathsf{K}\mathsf{I})\boldsymbol{\Omega}$도 $\mathrm{SN}$의 원소가 아니다. 베타 정규형의 (6)에 의해 $\mathsf{K}\mathsf{I}\boldsymbol{\Omega}$는 베타 정규형 $\mathsf{I}$를 갖는다.
:::

## 예시와 반례

:::example[축약 높이 구하기]
$M = \mathsf{I}(\mathsf{I}v_0)$에서 나가는 걸음은 바깥 레덱스를 바꾸는 것과 안쪽 레덱스를 바꾸는 것 둘이고, 결과는 모두 $\mathsf{I}v_0$입니다. $\mathsf{I}v_0$에서는 $v_0$으로만 가고 $v_0$은 정규형입니다. (2)와 (3)에 의해 $h(v_0) = 0$, $h(\mathsf{I}v_0) = 1$, $h(M) = 2$입니다.
:::

:::example[어느 길로 가느냐에 따라 길이가 다르다]
$M = (\lambda(v_1v_0v_0))(\mathsf{I}v_0)$은 바깥부터 바꾸면 $v_0(\mathsf{I}v_0)(\mathsf{I}v_0)$이 되고, 여기서 두 걸음을 더 가서 모두 세 걸음입니다. 인수부터 바꾸면 $(\lambda(v_1v_0v_0))v_0$을 거쳐 $v_0v_0v_0$까지 두 걸음입니다. 두 길의 끝은 같지만 길이는 다르고, $h(M) = 3$입니다.
:::

:::counterexample[갈래가 무한하면 끝없는 열이 없어도 상한이 없을 수 있다]
원소 $s$와, $1 \le k \le n$인 정수의 순서쌍 $(n, k)$ 전체로 된 집합에서 모든 $n \ge 1$에 대해 $s \to (n, n)$, $k \ge 2$이면 $(n, k) \to (n, k - 1)$로 정합시다. $(n, k)$의 높이는 $k - 1$입니다. $s$에서 $(n, n)$을 거쳐 $(n, 1)$까지는 $n$걸음이므로 $s$에서 시작하는 열의 길이에는 상한이 없고 $s$는 강정규화하지 않습니다. 그런데 $s$의 다음 원소는 모두 강정규화하고, 첫걸음 뒤에는 높이가 줄기만 하므로 끝없는 열도 없습니다. (2)와 (6)의 거꾸로에서 갈래가 유한하다는 조건을 뺄 수 없습니다.
:::

:::counterexample[성분이 강정규화해도 적용한 항은 아닐 수 있다]
$\lambda(v_0v_0)$은 베타 정규형이므로 $\mathrm{SN}$의 원소이고 높이가 $0$입니다. 그것을 자기 자신에 적용한 $\boldsymbol{\Omega}$는 $\mathrm{SN}$의 원소가 아닙니다. (7)의 (iv)는 거꾸로 가지 않습니다.
:::

## 확인 질문

:::check[$M \in \mathrm{SN}$이면 $M$에서 자기 자신으로 한 걸음 이상 가서 돌아올 수 있는가?]
없습니다. $n \ge 1$이고 $M \to_\beta^n M$이면 (1)에 의해 $h(M) + n \le h(M)$이 되어 모순입니다. $\boldsymbol{\Omega}$는 자기 자신으로 돌아오므로 $\mathrm{SN}$의 원소가 아니라는 것을 이렇게도 알 수 있습니다.
:::

:::check[$v_0(\mathsf{I}v_1)(\mathsf{I}(\mathsf{I}v_2))$의 축약 높이는 얼마인가?]
머리가 변수이므로 (7)의 (vi)에 의해 인수의 높이의 합입니다. $h(\mathsf{I}v_1) = 1$이고 $h(\mathsf{I}(\mathsf{I}v_2)) = 2$이므로 $3$입니다.
:::
