---
title: 기약원 분해
title_en: Factorization into Irreducibles
aliases: [기약원의 열, 본질적으로 같은 분해, factorization into irreducible elements, essentially equal factorizations]
kind: definition
field: ring-theory
msc: ["13F15"]
level: undergrad
summary: 정역에서 길이가 1 이상인 기약원의 열로 원소를 곱으로 쓴 것을 기약원 분해라 하고, 길이가 같고 항끼리 전단사로 짝지어 연관원이 되는 두 기약원의 열을 본질적으로 같다고 한다. 이 관계의 반사·대칭·추이, 기약원의 열의 곱은 0 도 가역원도 아니라는 것, 항 하나에 가역원을 곱하기, 이어 붙이기, 기약원의 분해는 그 자신 하나뿐이라는 것을 보인다.
requires: [function, injective-surjective-bijective, inverse-function, bijective-iff-inverse-is-a-function, function-composition, composition-preserves-injectivity-and-surjectivity, equivalence-relation, finite-set, prime-number, well-ordering-principle, ring, integral-domain, field, finite-products-in-a-commutative-ring, divisibility-in-integral-domains, rearranging-finite-products-in-a-commutative-ring, ring-examples]
sources:
  - ref: judson-abstract-algebra
    loc: "18.2절 Factorization in Integral Domains, unique factorization domain 의 정의 (p.228)"
    checked: original
    note: "출처는 기약원 분해와 그 유일성을 따로 정의하지 않고 UFD 의 정의(p.228)의 둘째 조건 안에서 'a = p1 ⋯ pr = q1 ⋯ qs … r = s and there is a π ∈ Sr such that pi and qπ(j) are associates for j = 1, …, r' 로 적는다. 원문의 첨자는 'pi and qπ(j)' 로 i 와 j 가 섞여 있다. 이 항목은 출처의 π ∈ S_r 대신 전단사 σ : {1, …, r} → {1, …, r} 를 쓰고, 그 조건에 '본질적으로 같다'라는 이름을 붙였다. 출처는 같은 자리에서 정수의 분해가 'unique up to the order of the pi's' 라고 적는다. (1)–(5)와 그 증명은 출처에 명제로 없다(검색: 'essentially' 1건은 p.275 의 모델–베유 추측에 관한 문장이고, 'up to the order|up to associate' 2건은 p.228 의 위 문장과 연습문제 18.12, 'equivalent factori' 0건. 18장의 연습문제를 처음부터 읽었다). (5)는 출처 Theorem 18.15 의 유일성 증명(p.230)의 끝 'qr+1 ⋯ qs is a unit, which contradicts the fact that qr+1, …, qs are irreducibles' 와 같은 논법이다."
  - ref: stacks-project-algebra
    loc: "Factorization 절, Definition 034P 와 Definition 034S, algebra.tex:29354–29366, 29412–29424"
    checked: original
    note: "출처의 UFD 정의(Definition 034S)는 두 기약원 분해 x = a_1 … a_m = b_1 … b_n 에 대하여 n = m 이고 a_i 와 b_{σ(i)} 가 연관원인 permutation σ : {1, …, n} → {1, …, n} 이 있다는 꼴로, 이 항목의 '본질적으로 같다'와 같은 조건이다. 출처는 그 조건에 이름을 붙이지 않는다. 출처의 기약원(Definition 034P)은 '0 이 아니고 가역원이 아니며 x = yz 이면 y 가 가역원이거나 x 와 연관원'인 원소로, 이 사이트의 divisibility-in-integral-domains (5)에 의해 같은 원소들이다."
proof: full
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 Judson Thm 18.15 의 두 오식과 재배열 검색, 길이의 경계 경우를 확인."
added: 2026-12-03
---

:::statement
$D$가 [[integral-domain|정역]]이라 하자. 가역원과 $D^{\times}$는 [[field|가역원과 체]]의 것이고, 연관원과 기약원은 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 것이다. 원소의 열, 그 곱, 이어 붙인 열은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱]]의 것이고, $k$번째 항을 뺀 열은 [[rearranging-finite-products-in-a-commutative-ring|가환환의 유한 곱의 재배열]]의 것이다.

**기약원의 열.** 길이 $r \ge 1$인 $D$의 원소의 열 $p_1, \dots, p_r$의 모든 항이 $D$의 기약원이면 이것을 **기약원의 열**이라 한다.

**기약원 분해.** $a \in D$이고 $p_1, \dots, p_r$이 기약원의 열이며 $a = p_1 \cdots p_r$이면, 이 열을 $a$의 **기약원 분해**(factorization into irreducibles)라 하고 $r$을 그 **길이**라 한다.

**본질적으로 같다.** 기약원의 두 열 $p_1, \dots, p_r$과 $q_1, \dots, q_s$가 **본질적으로 같다**(essentially equal)는 것은 정확히 $r = s$이고, 모든 $k \in \{1, \dots, r\}$에서 $p_k$와 $q_{\sigma(k)}$가 연관원인 [[injective-surjective-bijective|전단사]] $\sigma : \{1, \dots, r\} \to \{1, \dots, r\}$가 있을 때이다.

다음이 성립한다. 아래에서 $p_1, \dots, p_r$, $q_1, \dots, q_s$, $t_1, \dots, t_m$은 기약원의 열이다.

1. (반사, 대칭, 추이)
   - (i) $p$는 $p$와 본질적으로 같다.
   - (ii) $p$가 $q$와 본질적으로 같으면 $q$는 $p$와 본질적으로 같다.
   - (iii) $p$가 $q$와, $q$가 $t$와 본질적으로 같으면 $p$는 $t$와 본질적으로 같다.
2. (곱은 $0$도 가역원도 아니다) $p_1 \cdots p_r \ne 0$이고 $p_1 \cdots p_r \notin D^{\times}$이다. 따라서 기약원 분해를 갖는 원소는 $0$이 아니고 가역원이 아니다.
3. (항 하나에 가역원을 곱하기) $k \in \{1, \dots, r\}$이고 $u \in D^{\times}$라 하자. $q_k = u p_k$이고 $j \ne k$이면 $q_j = p_j$인 길이 $r$인 열 $q$는 기약원의 열이고 $p$와 본질적으로 같으며
   $$q_1 \cdots q_r = u\,(p_1 \cdots p_r)$$
   이다. 따라서 $p$가 $a$의 기약원 분해이면 $q$는 $ua$의 기약원 분해이다.
4. (이어 붙이기) $p$가 $a$의 기약원 분해이고 $q$가 $b$의 기약원 분해이면, $p$와 $q$를 이어 붙인 길이 $r + s$인 열은 $ab$의 기약원 분해이다.
5. (기약원의 분해) $a$가 $D$의 기약원이면 길이 $1$인 열 $a$는 $a$의 기약원 분해이고, $a$의 기약원 분해는 이것뿐이다. 곧 $q$가 $a$의 기약원 분해이면 $s = 1$이고 $q_1 = a$이다.
:::

:::english
Let $D$ be an integral domain. Units and $D^{\times}$ are those of the entry on units and fields, and associates and irreducible elements are those of the entry on divisibility in integral domains. Sequences of elements, their products and concatenations are those of the entry on finite products in a commutative ring, and the sequence with the $k$th term removed is that of the entry on rearranging finite products in a commutative ring.

**Sequence of irreducibles.** A sequence $p_1, \dots, p_r$ of elements of $D$ of length $r \ge 1$ all of whose terms are irreducible elements of $D$ is called a **sequence of irreducibles**.

**Factorization into irreducibles.** If $a \in D$, $p_1, \dots, p_r$ is a sequence of irreducibles and $a = p_1 \cdots p_r$, then this sequence is called a **factorization into irreducibles** of $a$, and $r$ is called its **length**.

**Essentially equal.** Two sequences of irreducibles $p_1, \dots, p_r$ and $q_1, \dots, q_s$ are **essentially equal** precisely when $r = s$ and there is a bijection $\sigma : \{1, \dots, r\} \to \{1, \dots, r\}$ such that $p_k$ and $q_{\sigma(k)}$ are associates for every $k \in \{1, \dots, r\}$.

The following hold. Below, $p_1, \dots, p_r$, $q_1, \dots, q_s$ and $t_1, \dots, t_m$ are sequences of irreducibles.

1. (Reflexivity, symmetry, transitivity)
   - (i) $p$ is essentially equal to $p$.
   - (ii) If $p$ is essentially equal to $q$, then $q$ is essentially equal to $p$.
   - (iii) If $p$ is essentially equal to $q$ and $q$ is essentially equal to $t$, then $p$ is essentially equal to $t$.
2. (The product is neither $0$ nor a unit) $p_1 \cdots p_r \ne 0$ and $p_1 \cdots p_r \notin D^{\times}$. Consequently, an element having a factorization into irreducibles is nonzero and not a unit.
3. (Multiplying one term by a unit) Let $k \in \{1, \dots, r\}$ and $u \in D^{\times}$. The sequence $q$ of length $r$ with $q_k = u p_k$ and $q_j = p_j$ for $j \ne k$ is a sequence of irreducibles, is essentially equal to $p$, and
   $$q_1 \cdots q_r = u\,(p_1 \cdots p_r).$$
   Consequently, if $p$ is a factorization into irreducibles of $a$, then $q$ is a factorization into irreducibles of $ua$.
4. (Concatenation) If $p$ is a factorization into irreducibles of $a$ and $q$ is one of $b$, then the concatenation of $p$ and $q$, of length $r + s$, is a factorization into irreducibles of $ab$.
5. (Factorization of an irreducible) If $a$ is an irreducible element of $D$, then the sequence $a$ of length $1$ is a factorization into irreducibles of $a$, and it is the only one: if $q$ is a factorization into irreducibles of $a$, then $s = 1$ and $q_1 = a$.
:::

## 직관

정수 $12$를 소수와 그 음수의 곱으로 쓰는 방법은 $2 \cdot 2 \cdot 3$, $3 \cdot 2 \cdot 2$, $(-2) \cdot (-2) \cdot 3$처럼 여럿입니다. 그러나 이것들은 순서와 부호만 다를 뿐, 부호를 떼면 같은 소수들로 이루어져 있습니다. 일반적인 정역에서 "부호"의 자리에 오는 것이 가역원이고, "같은 소수"의 자리에 오는 것이 연관원입니다. 그래서 두 분해를 비교할 때는 순서를 바꾸는 전단사 $\sigma$와 항마다 연관원인지만 묻습니다. 이것이 **본질적으로 같다**의 뜻입니다.

카드 한 벌을 다시 섞어도 같은 카드들이고, 카드마다 앞뒤를 뒤집어 놓아도 같은 카드입니다. 섞는 것이 전단사 $\sigma$에, 뒤집는 것이 가역원을 곱하는 것에 해당합니다. 다만 카드의 장수가 다르면 같은 벌이 아니듯이, 길이 $r = s$는 정의에 따로 넣었습니다.

분해의 항은 기약원으로만 둡니다. 가역원을 항으로 허락하면 $5 = (-1) \cdot (-5)$처럼 기약원도 길이가 다른 분해를 갖게 되어 길이를 비교할 수 없습니다. (5)는 기약원만 쓰면 기약원의 분해가 그 자신 하나뿐이라는 것입니다. 정의를 원소마다 따로 하지 않고 "기약원의 열"에 대해 하는 것은, 곱이 같다는 것만 알고 그 곱을 아직 모를 때에도 두 열을 비교하기 위해서입니다.

## 증명

:::idea
(1)은 항등함수, 역함수, 합성으로 전단사를 만들고 연관원이 동치관계라는 것을 쓴다. (2)는 마지막 항을 떼어 곱이 가역원이면 마지막 항이 가역원이 된다는 것으로, (3)은 $k$번째 항을 맨 뒤로 보내 계산하고, (5)는 길이가 $2$ 이상이면 (2)로 두 인수가 모두 가역원이 아니어서 기약원이라는 것과 어긋난다는 것으로 보인다.
:::

:::hint
(1)의 (ii)에서는 $\sigma$의 역함수 $\sigma^{-1}$이 다시 전단사인지부터 확인하세요.
:::

:::proof
**쓰는 사실.** "곱의 ($n$)"은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱]]의 ($n$), "재배열의 ($n$)"은 [[rearranging-finite-products-in-a-commutative-ring|가환환의 유한 곱의 재배열]]의 ($n$), "나눔의 ($n$)"은 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 ($n$)이다. 나눔의 (2)에 의해 "연관원이다"는 [[equivalence-relation|동치관계]]이다. [[field|가역원과 체]]의 (1)에 의해 $D^{\times}$는 곱셈에 대한 군이다. 정수의 순서는 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 (Z5), (Z7)을 쓴다.

**1.** (i) 항등함수 $i$는 전단사이고, 모든 $k$에서 $p_k$는 $p_{i(k)} = p_k$와 연관원이다.

(ii) $r = s$이고 $\sigma$가 정의의 전단사라 하자. [[bijective-iff-inverse-is-a-function|전단사와 역함수]]에 의해 역관계 $\sigma^{-1}$은 $\{1, \dots, r\}$에서 $\{1, \dots, r\}$으로의 함수이고, [[inverse-function|역함수]]의 두 등식 $\sigma^{-1} \circ \sigma = i$, $\sigma \circ \sigma^{-1} = i$가 성립한다. $\sigma^{-1}(k) = \sigma^{-1}(k')$이면 $k = \sigma(\sigma^{-1}(k)) = \sigma(\sigma^{-1}(k')) = k'$이므로 $\sigma^{-1}$은 단사이고, 모든 $j$에서 $j = \sigma^{-1}(\sigma(j))$이므로 전사이다. $k \in \{1, \dots, r\}$이고 $j = \sigma^{-1}(k)$라 하면 $p_j$와 $q_{\sigma(j)} = q_k$가 연관원이므로, 대칭성에 의해 $q_k$와 $p_{\sigma^{-1}(k)}$가 연관원이다.

(iii) $r = s$이고 $\sigma$가 $p$와 $q$의, $s = m$이고 $\rho$가 $q$와 $t$의 전단사라 하자. [[composition-preserves-injectivity-and-surjectivity|합성에 관한 정리]]의 3번에 의해 [[function-composition|합성]] $\rho \circ \sigma$는 $\{1, \dots, r\}$의 전단사이다. 모든 $k$에서 $p_k$와 $q_{\sigma(k)}$가, $q_{\sigma(k)}$와 $t_{\rho(\sigma(k))}$가 연관원이므로 추이성에 의해 $p_k$와 $t_{(\rho \circ \sigma)(k)}$가 연관원이다. 또 $r = m$이다.

**2.** 기약원은 $0$이 아니므로 모든 항이 $0$이 아니고, $D$는 정역이므로 곱의 (7)에 의해 $P = p_1 \cdots p_r \ne 0$이다. $r \ge 1$이므로 곱의 (2)를 길이 $(r - 1) + 1$인 열에 쓰면 $P = (p_1 \cdots p_{r-1})\, p_r$이다. $P \in D^{\times}$라고 하자. $w = P^{-1}$로 두면 $1 = wP = \bigl(w\,(p_1 \cdots p_{r-1})\bigr)\, p_r$이고, $D$는 가환이므로 $p_r \bigl(w\,(p_1 \cdots p_{r-1})\bigr) = 1$이기도 하다. 그러면 가역원의 정의에 의해 $p_r \in D^{\times}$인데, $p_r$은 기약원이므로 가역원이 아니어서 어긋난다. 따라서 $P \notin D^{\times}$이다. 둘째 문장은 $a = P$에 대한 첫째 문장이다.

**3.** 항이 식으로 정해져 있으므로 [[finite-products-in-a-commutative-ring|가환환의 유한 곱]]의 진술에 의해 열 $q$가 있다. $q_k = u p_k$이고 $u \in D^{\times}$이므로 $q_k$와 $p_k$는 연관원이고, 나눔의 (4)에 의해 $q_k$는 기약원이다. $j \ne k$이면 $q_j = p_j$는 기약원이다. 따라서 $q$는 기약원의 열이다. 항등함수 $i$를 쓰면 모든 $j$에서 $p_j$와 $q_{i(j)} = q_j$가 연관원이므로($j = k$이면 대칭성, $j \ne k$이면 반사성) $p$와 $q$는 본질적으로 같다.

곱을 계산한다. $r = (r - 1) + 1$이므로 $p$에서 $k$번째 항을 뺀 길이 $r - 1$인 열 $c$가 있다. $q$에서 $k$번째 항을 뺀 열도 $c$이다. $j < k$이면 그 $j$번째 항은 $q_j = p_j = c_j$이고, $k \le j \le r - 1$이면 $j + 1 \ne k$이므로 $q_{j+1} = p_{j+1} = c_j$이기 때문이다. 재배열의 (1)과 $D$의 결합법칙·교환법칙에 의해
$$
\begin{aligned}
q_1 \cdots q_r &= (c_1 \cdots c_{r-1})(u\,p_k) \\
&= u\,\bigl((c_1 \cdots c_{r-1})\,p_k\bigr) \\
&= u\,(p_1 \cdots p_r)
\end{aligned}
$$
이다. $a = p_1 \cdots p_r$이면 $q_1 \cdots q_r = ua$이므로 마지막 문장이 나온다.

**4.** 이어 붙인 열의 항은 $p$의 항이거나 $q$의 항이므로 모두 기약원이고, 길이 $r + s \ge 1$이다((Z7)). 곱의 (3)에 의해 그 곱은 $(p_1 \cdots p_r)(q_1 \cdots q_s) = ab$이다.

**5.** 곱의 (1)에 의해 길이 $1$인 열 $a$의 곱은 $a$이고, $a$는 기약원이므로 이 열은 $a$의 기약원 분해이다. 이제 $q$가 $a$의 기약원 분해라 하자. $s \ge 2$라고 하자. 곱의 (2)를 길이 $(s - 1) + 1$인 열에 쓰면 $a = (q_1 \cdots q_{s-1})\, q_s$이다. $a$는 기약원이므로 $q_1 \cdots q_{s-1} \in D^{\times}$이거나 $q_s \in D^{\times}$이다. 그런데 $q_1, \dots, q_{s-1}$은 길이 $s - 1 \ge 1$인 기약원의 열이므로 (2)에 의해 그 곱은 가역원이 아니고, $q_s$는 기약원이므로 가역원이 아니어서 어긋난다. 따라서 $s < 2$이고, $s \ge 1$이므로 (Z5)와 (Z1)에 의해 $s = 1$이다. 곱의 (1)에 의해 $a = q_1$이다. $\blacksquare$
:::

## 예시와 반례

:::example[정수 $-12$의 두 기약원 분해]
[[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (9)의 (iii)에 의해 $2$, $-2$, $3$, $-3$은 $\mathbb{Z}$의 기약원입니다($2$와 $3$은 소수입니다). $p = (2, -2, 3)$과 $q = (-3, 2, 2)$는 기약원의 열이고, 앞에서부터 곱하면 $2 \cdot (-2) = -4$, $(-4) \cdot 3 = -12$이고 $(-3) \cdot 2 = -6$, $(-6) \cdot 2 = -12$이므로 둘 다 $-12$의 기약원 분해입니다.

$\sigma(1) = 2$, $\sigma(2) = 3$, $\sigma(3) = 1$로 두면 $\sigma$는 $\{1, 2, 3\}$의 전단사이고, $p_1 = 2$와 $q_2 = 2$, $p_2 = -2$와 $q_3 = 2$, $p_3 = 3$과 $q_1 = -3$이 각각 연관원입니다(같은 항목의 (9)의 (ii)). 따라서 두 분해는 본질적으로 같습니다.
:::

:::counterexample[가역원 $-1$을 항으로 넣은 열]
$5$는 소수이므로 $\mathbb{Z}$의 기약원이고, (5)에 의해 $5$의 기약원 분해는 길이 $1$인 열 $5$뿐입니다. 열 $(-1, -5)$의 곱도 $5$이지만, $-1$은 $\mathbb{Z}^{\times} = \{1, -1\}$([[field|가역원과 체]]의 (2)의 (i))에 속하므로 기약원이 아니고, 이 열은 기약원의 열이 아닙니다. 가역원을 항으로 허락했다면 $5$에 길이가 $1$인 분해와 $2$인 분해가 함께 있었을 것입니다.
:::

:::example[체에는 기약원 분해가 없다]
$F$가 체이면 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (8)에 의해 $F$에는 기약원이 없으므로 기약원의 열이 하나도 없고, 어떤 원소도 기약원 분해를 갖지 않습니다. (2)와도 맞습니다. 체에서는 $0$이 아닌 원소가 모두 가역원이어서 "$0$이 아니고 가역원이 아닌 원소"가 없기 때문입니다.
:::

## 확인 질문

:::check[길이 $1$인 열 $6$은 $\mathbb{Z}$에서 $6$의 기약원 분해인가?]
아닙니다. $6 = 2 \cdot 3$이고 $2$와 $3$은 $\{1, -1\}$에 속하지 않으므로 $6$은 기약원이 아니고, 열 $6$은 기약원의 열이 아닙니다. $6$의 기약원 분해로는 $(2, 3)$이 있습니다.
:::

:::check[$p = (2, 3)$에 (3)을 $k = 2$, $u = -1$로 쓰면 어떤 열이 나오고, 그 곱은 무엇인가?]
$q_2 = (-1) \cdot 3 = -3$, $q_1 = 2$이므로 $q = (2, -3)$입니다. 곱은 $2 \cdot (-3) = -6 = (-1)(2 \cdot 3)$이므로 $q$는 $-6$의 기약원 분해이고, 항등함수 $\sigma$로 $p$와 본질적으로 같습니다.
:::
