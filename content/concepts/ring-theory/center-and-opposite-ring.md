---
title: 환의 중심과 중심화, 반대환
title_en: Center, Centralizers, and the Opposite Ring
aliases: [왼쪽 아이디얼, 오른쪽 아이디얼, 양쪽 아이디얼, 환의 중심, 환의 중심화, 반대환, 멱등원, 모서리환, 부분대수, 반대대수, left ideal, right ideal, center of a ring, centralizer, opposite ring, idempotent, subalgebra]
kind: definition
field: ring-theory
msc: ["16-01"]
level: undergrad
summary: 곱셈이 가환이 아닌 환에서 왼쪽 아이디얼과 오른쪽 아이디얼, 부분집합의 중심화와 환의 중심, 곱의 순서를 바꾼 반대환을 정의한다. 중심화가 부분환이고 역원을 품는 것, 반대환이 왼쪽과 오른쪽을 맞바꾸는 것, 멱등원 e 가 단위원이 e 인 환 eRe 를 주는 것을 보인다. 체 위의 대수에서 이것들이 부분공간이고 부분대수인 것을 확인한다.
requires: [ring, field, subring, ideal, ring-homomorphism, subgroup, direct-product-of-rings, tensor-algebra, dimension-over-a-field, quotient-ring, modules-vector-spaces-and-abelian-groups, ring-examples]
sources:
  - ref: etingof-introduction-to-representation-theory
    loc: "1.4 Ideals, p.10; 1.5 Quotients, p.11; 1.3 Representations, Problem 1.21, Problem 1.22, p.10"
    checked: original
    note: "출처는 체 위의 결합 대수에서 왼쪽, 오른쪽, 양쪽 아이디얼을 정의하고(1.4절), 연습문제 1.21 에서 중심을, 1.22 에서 순서를 바꾼 곱을 갖는 대수를 쓴다. 이 항목은 왼쪽·오른쪽 아이디얼과 중심, 반대환을 단위원을 갖는 환에서 정의한다. 1.4절은 오른쪽 아이디얼이 대수 A^op 의 정칙 표현의 부분표현과 같다고 적으며, (3)의 (iii)이 이것이다. 1.5절은 양쪽 아이디얼에 대한 몫 A/I 가 다시 대수임을 보이며, (6)의 (iv)가 이것이다."
  - ref: stacks-project-brauer
    loc: "Noncommutative algebras 절의 첫 문단과 정의 definition-opposite, 중심화의 정의, brauer.tex:32–37, 73–78, 169–175"
    checked: original
    note: "출처의 대수는 k 를 중심으로 보내는 환 준동형이 주어진 환이고, 곱의 순서를 뒤집은 대수를 'opposite algebra' 라 한다. (6)의 구조 사상과 반대대수가 이것이다. 출처의 대수는 영환일 수 있고, 이 항목의 k-대수는 1 ≠ 0 이다. 부분대수의 중심화가 k-대수라는 것도 적으며, (6)의 (ii)에 해당한다."
  - ref: coquand-lombardi-neuwirth-central-simple-algebras
    loc: "Lemma 1.1 앞의 중심화와 Basic definitions, p.3–4; Lemma 2.2, p.6"
    checked: original
    note: "출처는 부분대수가 1 을 품는다고 약속하고 중심화가 부분대수라고 적는다. (1)의 (i)과 (6)의 (ii)에서 증명을 적었다. Lemma 2.2 의 증명은 eAe 를 x = exe 인 원소 전체로 적고, 진술은 e 가 그 단위원이며 eAe 가 A 의 부분대수는 아니라고 적는다. (4)와 반례 '부분환 $eRe$가 $R$의 단위원을 품지 않을 수 있다'가 이것이다."
  - ref: bresar-wedderburn-artin
    loc: "2절의 한쪽 아이디얼의 정의, p.2; 2.4절의 멱등원의 정의와 Lemma 2.10 앞의 문장, Example 2.11, p.4"
    checked: original
    note: "출처는 멱등원 e 에 대하여 eRe 가 단위원 e 를 갖는 환이라고 증명 없이 적는다. (4)는 eRe 를 ex = x = xe 인 원소 전체로도 적고 단위원이 e 임을 보인다. 예시 '$2 \\times 2$ 행렬환의 왼쪽 아이디얼과 오른쪽 아이디얼'의 L 은 Example 2.11 의 한 열 말고는 0 인 행렬 전체와 같은 대상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$이 [[ring|환]]의 뜻에서 단위원 $1$을 갖는 환이라 하자. 따라서 $1 \ne 0$이고, 곱셈은 교환법칙을 만족하지 않아도 된다. 가역원, 역원 $x^{-1}$, $R^{\times}$는 [[field|가역원과 체]]의 것이고, 부분환은 [[subring|부분환]], 아이디얼, 진아이디얼, 왼쪽 흡수와 오른쪽 흡수는 [[ideal|아이디얼]]의 것이다. 환 준동형, 환 동형사상, $\cong$은 [[ring-homomorphism|환 준동형]]의 것이다. 환 준동형 $\varphi : R \to R'$이 단위원을 갖는 환 사이에서 $\varphi(1) = 1$을 만족하면 "$1$을 $1$로 보낸다"고 말한다.

**한쪽 아이디얼.** $I$가 덧셈군 $(R, +)$의 [[subgroup|부분군]]이라 하자. $I$가 $R$의 **왼쪽 아이디얼**(left ideal)인 것은 정확히 모든 $r \in R$, $a \in I$에서 $ra \in I$일 때이고, **오른쪽 아이디얼**(right ideal)인 것은 정확히 모든 $r \in R$, $a \in I$에서 $ar \in I$일 때이다. [[ideal|아이디얼]]은 정확히 왼쪽 아이디얼이면서 오른쪽 아이디얼인 것이고, 한쪽 아이디얼과 구별할 때는 **양쪽 아이디얼**(two-sided ideal)이라 부른다.

**중심화와 중심.** $S \subseteq R$일 때
$$
\begin{aligned}
C_R(S) &= \{x \in R : xs = sx \\
&\qquad (\text{모든 } s \in S)\}, \\
Z(R) &= C_R(R)
\end{aligned}
$$
로 정하고, $C_R(S)$를 $R$에서 $S$의 **중심화**(centralizer), $Z(R)$을 환 $R$의 **중심**(center)이라 한다. $a \in R$이면 $C_R(\{a\})$를 $C_R(a)$로 쓴다.

**반대환.** 집합 $R$과 $R$의 덧셈을 그대로 두고, 곱셈을 모든 $x, y \in R$에서
$$
x \ast y = yx
$$
로 바꾼 것을 $R$의 **반대환**(opposite ring)이라 하고 $R^{\mathrm{op}}$로 쓴다. 오른쪽의 $yx$는 $R$의 곱이다.

다음이 성립한다. $S, T \subseteq R$이고, $R'$도 단위원을 갖는 환이다.

1. (중심화)
   - (i) $C_R(S)$는 $1$을 원소로 갖는 $R$의 부분환이고, 따라서 단위원 $1$을 갖는 환이다. $C_R(\emptyset) = R$이다.
   - (ii) $S \subseteq C_R(C_R(S))$이고, $S \subseteq T$이면 $C_R(T) \subseteq C_R(S)$이다. 따라서 $C_R(C_R(C_R(S))) = C_R(S)$이다.
   - (iii) $Z(R)$은 단위원을 갖는 가환환이고 $Z(R) \subseteq C_R(S)$이다. $R$이 가환환인 것은 정확히 $Z(R) = R$일 때이다.
   - (iv) $\varphi : R \to R'$이 환 동형사상이면 $\varphi(C_R(S)) = C_{R'}(\varphi(S))$이다. 특히 $\varphi(Z(R)) = Z(R')$이다.
2. (역원) $x \in R^{\times}$이고 $x \in C_R(S)$이면 $x^{-1} \in C_R(S)$이다.
3. (반대환)
   - (i) $R^{\mathrm{op}}$는 $R$과 같은 $0$, $-x$와 단위원 $1$을 갖는 환이다. $(R^{\mathrm{op}})^{\mathrm{op}} = R$이고, $R^{\mathrm{op}} = R$인 것은 정확히 $R$이 가환환일 때이다.
   - (ii) $R$과 $R^{\mathrm{op}}$는 가역원과 그 역원이 같고, $C_{R^{\mathrm{op}}}(S) = C_R(S)$이다. 특히 $Z(R^{\mathrm{op}}) = Z(R)$이다.
   - (iii) $R^{\mathrm{op}}$의 왼쪽 아이디얼은 정확히 $R$의 오른쪽 아이디얼이고, $R^{\mathrm{op}}$의 오른쪽 아이디얼은 정확히 $R$의 왼쪽 아이디얼이다. 따라서 두 환의 양쪽 아이디얼은 같다.
   - (iv) 함수 $\varphi : R \to R'$이 환 준동형 $R \to R'$인 것은 정확히 환 준동형 $R^{\mathrm{op}} \to R'^{\mathrm{op}}$일 때이다. 따라서 $R \cong R'$이면 $R^{\mathrm{op}} \cong R'^{\mathrm{op}}$이다. 함수 $\varphi : R \to R'$이 환 준동형 $R^{\mathrm{op}} \to R'$인 것은 정확히 모든 $x, y \in R$에서 $\varphi(x + y) = \varphi(x) + \varphi(y)$이고 $\varphi(xy) = \varphi(y)\varphi(x)$일 때이다.
4. (멱등원이 주는 환) $e \in R$이 $ee = e$를 만족할 때 $e$를 **멱등원**(idempotent)이라 한다. $e$가 멱등원이면
   $$
   eRe = \{exe : x \in R\}
   $$
   는 $ex = x = xe$인 $x \in R$ 전체의 집합이고, $R$의 부분환이다. $e \ne 0$이면 $eRe$는 단위원 $e$를 갖는 환이다.
5. (직곱) $n$이 자연수이고 $R_1, \dots, R_n$이 단위원을 갖는 환의 열이라 하자. [[direct-product-of-rings|환의 직곱]]의 (8)의 환 $\prod_{k=1}^{n} R_k$에 대하여 $Z\bigl(\prod_{k=1}^{n} R_k\bigr) = \prod_{k=1}^{n} Z(R_k)$이고 $\bigl(\prod_{k=1}^{n} R_k\bigr)^{\mathrm{op}} = \prod_{k=1}^{n} R_k^{\mathrm{op}}$이다.
6. (체 위의 대수) $k$가 체이고 $A$가 [[tensor-algebra|텐서 대수]]의 뜻에서 구조 사상이 $\eta$인 $k$-대수라 하자.
   - (i) $\eta$는 단사이고 $\eta(k) \subseteq Z(A)$이다. 앞으로 $c \in k$와 $\eta(c) = c1 \in A$를 같은 것으로 보고 $k \subseteq Z(A)$로 쓴다. $k$-대수 $A$가 유한차원이라는 것은 $k$ 위의 벡터공간 $A$가 [[dimension-over-a-field|유한차원]]이라는 뜻이다.
   - (ii) $A$의 부분환 $B$가 $1 \in B$이고 모든 $c \in k$, $b \in B$에서 $cb \in B$를 만족할 때 $B$를 $A$의 **부분대수**(subalgebra)라 한다. 이것은 $k \subseteq B$인 부분환이라는 것과 같다. 부분대수는 $c$를 $c$로 보내는 함수를 구조 사상으로 하는 $k$-대수이다. $C_A(S)$는 모든 $S \subseteq A$에서 부분대수이고, 특히 $Z(A)$가 그렇다.
   - (iii) $A^{\mathrm{op}}$는 같은 $\eta$를 구조 사상으로 하는 $k$-대수이고 스칼라배가 $A$와 같다. $e \in A$가 $0$이 아닌 멱등원이면 $eAe$는 $c$를 $ce$로 보내는 함수를 구조 사상으로 하는 $k$-대수이고, 스칼라배는 $A$의 것을 제한한 것이다.
   - (iv) $A$의 왼쪽 아이디얼과 오른쪽 아이디얼은 모두 $k$ 위의 벡터공간 $A$의 부분공간이다. $I$가 $A$의 진아이디얼(양쪽)이면 [[quotient-ring|몫환]] $A/I$는 $c$를 $c + I$로 보내는 함수를 구조 사상으로 하는 $k$-대수이고, 표준 준동형 $A \to A/I$는 $k$-대수 준동형이다.
   - (v) $n$이 자연수이고 $A_1, \dots, A_n$이 $k$-대수의 열이면 $\prod_{i=1}^{n} A_i$는 성분마다의 스칼라배로 $k$-대수이다.
:::

:::english
Let $R$ be a ring with identity $1$ in the sense of the entry on rings. Thus $1 \ne 0$, and the multiplication need not be commutative. Units, inverses $x^{-1}$ and $R^{\times}$ are those of the entry on units and fields; subrings are those of the entry on subrings; ideals, proper ideals, left absorption and right absorption are those of the entry on ideals. Ring homomorphisms, ring isomorphisms and $\cong$ are those of the entry on ring homomorphisms. If a ring homomorphism $\varphi : R \to R'$ between rings with identity satisfies $\varphi(1) = 1$, we say that it sends $1$ to $1$.

**One-sided ideals.** Let $I$ be a subgroup of the additive group $(R, +)$. $I$ is a **left ideal** of $R$ exactly when $ra \in I$ for all $r \in R$ and $a \in I$, and a **right ideal** exactly when $ar \in I$ for all $r \in R$ and $a \in I$. An ideal is exactly a left ideal that is also a right ideal; to distinguish it from one-sided ideals it is called a **two-sided ideal**.

**Centralizers and the center.** For $S \subseteq R$ put $C_R(S) = \{x \in R : xs = sx \text{ for all } s \in S\}$ and $Z(R) = C_R(R)$. $C_R(S)$ is the **centralizer** of $S$ in $R$, and $Z(R)$ is the **center** of the ring $R$. For $a \in R$, $C_R(\{a\})$ is written $C_R(a)$.

**The opposite ring.** Keep the set $R$ and its addition, and replace the multiplication by $x \ast y = yx$ for all $x, y \in R$. The result is the **opposite ring** of $R$, written $R^{\mathrm{op}}$. The product $yx$ on the right is that of $R$.

The following hold. Here $S, T \subseteq R$, and $R'$ is also a ring with identity.

1. (Centralizers)
   - (i) $C_R(S)$ is a subring of $R$ containing $1$, hence a ring with identity $1$. $C_R(\emptyset) = R$.
   - (ii) $S \subseteq C_R(C_R(S))$, and $S \subseteq T$ implies $C_R(T) \subseteq C_R(S)$. Hence $C_R(C_R(C_R(S))) = C_R(S)$.
   - (iii) $Z(R)$ is a commutative ring with identity and $Z(R) \subseteq C_R(S)$. $R$ is commutative exactly when $Z(R) = R$.
   - (iv) If $\varphi : R \to R'$ is a ring isomorphism, then $\varphi(C_R(S)) = C_{R'}(\varphi(S))$. In particular $\varphi(Z(R)) = Z(R')$.
2. (Inverses) If $x \in R^{\times}$ and $x \in C_R(S)$, then $x^{-1} \in C_R(S)$.
3. (The opposite ring)
   - (i) $R^{\mathrm{op}}$ is a ring with the same $0$, $-x$ and identity $1$ as $R$. $(R^{\mathrm{op}})^{\mathrm{op}} = R$, and $R^{\mathrm{op}} = R$ exactly when $R$ is commutative.
   - (ii) $R$ and $R^{\mathrm{op}}$ have the same units with the same inverses, and $C_{R^{\mathrm{op}}}(S) = C_R(S)$. In particular $Z(R^{\mathrm{op}}) = Z(R)$.
   - (iii) The left ideals of $R^{\mathrm{op}}$ are exactly the right ideals of $R$, and the right ideals of $R^{\mathrm{op}}$ are exactly the left ideals of $R$. Hence the two rings have the same two-sided ideals.
   - (iv) A function $\varphi : R \to R'$ is a ring homomorphism $R \to R'$ exactly when it is a ring homomorphism $R^{\mathrm{op}} \to R'^{\mathrm{op}}$. Hence $R \cong R'$ implies $R^{\mathrm{op}} \cong R'^{\mathrm{op}}$. A function $\varphi : R \to R'$ is a ring homomorphism $R^{\mathrm{op}} \to R'$ exactly when $\varphi(x + y) = \varphi(x) + \varphi(y)$ and $\varphi(xy) = \varphi(y)\varphi(x)$ for all $x, y \in R$.
4. (Rings from idempotents) An element $e \in R$ with $ee = e$ is called an **idempotent**. If $e$ is an idempotent, then $eRe = \{exe : x \in R\}$ is the set of all $x \in R$ with $ex = x = xe$, and it is a subring of $R$. If $e \ne 0$, then $eRe$ is a ring with identity $e$.
5. (Direct products) Let $n$ be a natural number and $R_1, \dots, R_n$ rings with identity. For the ring $\prod_{k=1}^{n} R_k$ of (8) of the entry on direct products of rings, $Z\bigl(\prod_{k=1}^{n} R_k\bigr) = \prod_{k=1}^{n} Z(R_k)$ and $\bigl(\prod_{k=1}^{n} R_k\bigr)^{\mathrm{op}} = \prod_{k=1}^{n} R_k^{\mathrm{op}}$.
6. (Algebras over a field) Let $k$ be a field and $A$ a $k$-algebra with structure map $\eta$, in the sense of the entry on the tensor algebra.
   - (i) $\eta$ is injective and $\eta(k) \subseteq Z(A)$. From now on we identify $c \in k$ with $\eta(c) = c1 \in A$ and write $k \subseteq Z(A)$. A $k$-algebra $A$ is finite-dimensional if the vector space $A$ over $k$ is finite-dimensional.
   - (ii) A subring $B$ of $A$ with $1 \in B$ and $cb \in B$ for all $c \in k$, $b \in B$ is called a **subalgebra** of $A$. This is the same as a subring with $k \subseteq B$. A subalgebra is a $k$-algebra whose structure map sends $c$ to $c$. $C_A(S)$ is a subalgebra for every $S \subseteq A$; in particular $Z(A)$ is.
   - (iii) $A^{\mathrm{op}}$ is a $k$-algebra with the same structure map $\eta$, and it has the same scalar multiplication as $A$. If $e \in A$ is a nonzero idempotent, $eAe$ is a $k$-algebra whose structure map sends $c$ to $ce$, and its scalar multiplication is the restriction of that of $A$.
   - (iv) Every left ideal and every right ideal of $A$ is a subspace of the vector space $A$ over $k$. If $I$ is a proper (two-sided) ideal of $A$, the quotient ring $A/I$ is a $k$-algebra whose structure map sends $c$ to $c + I$, and the canonical homomorphism $A \to A/I$ is a $k$-algebra homomorphism.
   - (v) If $n$ is a natural number and $A_1, \dots, A_n$ are $k$-algebras, then $\prod_{i=1}^{n} A_i$ is a $k$-algebra with componentwise scalar multiplication.
:::

## 직관

가환환에서는 $ax$와 $xa$를 구별할 일이 없습니다. 곱의 순서가 중요해지면 한 가지였던 것이 둘로 갈라집니다. $a$의 왼쪽에 아무 원소나 곱해도 닫혀 있는 집합과 오른쪽에 곱해도 닫혀 있는 집합이 다르고, 앞의 것이 왼쪽 아이디얼, 뒤의 것이 오른쪽 아이디얼입니다. 몫환을 만들 수 있는 것은 둘을 모두 만족하는 양쪽 아이디얼입니다.

중심화 $C_R(S)$는 $S$의 원소와는 순서를 바꾸어 곱해도 되는 원소를 모은 것입니다. $S$에 원소를 더 넣으면 조건이 늘어나므로 $C_R(S)$는 그대로이거나 작아집니다. 가장 작은 것이 중심 $Z(R)$이고, 이 원소들은 $R$의 어떤 원소와 곱하든 순서에 신경 쓸 필요가 없습니다. 체 $k$ 위의 대수에서 스칼라는 모두 중심에 있습니다.

반대환은 새 환이라기보다 같은 환을 거울에 비춘 것입니다. 왼쪽에 관한 정리를 $R^{\mathrm{op}}$에 쓰면 $R$의 오른쪽에 관한 정리가 됩니다. 그래서 이 강의는 왼쪽 아이디얼과 왼쪽 가군만 자세히 다루고, 오른쪽이 필요하면 (3)의 (iii)으로 옮깁니다. 행렬의 전치처럼 곱의 순서를 뒤집는 함수는 반대환에서 나가는 준동형으로 읽습니다.

## 증명

:::idea
모두 정의를 펼치면 나온다. $C_R(S)$의 원소의 차와 곱이 다시 $S$의 원소와 교환되는지 보고, 반대환에서는 등식을 오른쪽에서 왼쪽으로 읽는다. (4)에서는 $e(exe) = exe = (exe)e$가 핵심이다.
:::

:::hint
(2)는 $xs = sx$의 양쪽에 왼쪽과 오른쪽에서 $x^{-1}$을 곱한다.
:::

:::hint
(1)의 (ii)의 마지막 등식은 $S \subseteq C_R(C_R(S))$에 $C_R$을 취한 것과, 같은 포함 관계를 $S$ 대신 $C_R(S)$에 쓴 것을 합친다.
:::

:::proof
**1의 증명.** (i) $0s = 0 = s0$, $1s = s = s1$이므로 $0, 1 \in C_R(S)$이다. $x, y \in C_R(S)$이고 $s \in S$이면 $(x - y)s = xs - ys = sx - sy = s(x - y)$이고 $(xy)s = x(ys) = x(sy) = (xs)y = (sx)y = s(xy)$이다. [[subring|부분환]]의 (2)에 의해 $C_R(S)$는 부분환이고, 부분환의 (5)의 (i)에 의해 단위원 $1$을 갖는 환이다. $S = \emptyset$이면 조건이 없으므로 $C_R(\emptyset) = R$이다.

(ii) $s \in S$이면 모든 $x \in C_R(S)$에서 $sx = xs$이므로 $s \in C_R(C_R(S))$이다. $S \subseteq T$이고 $x$가 $T$의 모든 원소와 교환되면 $S$의 모든 원소와도 교환된다. 앞의 포함 관계에 뒤의 것을 쓰면 $C_R(C_R(C_R(S))) \subseteq C_R(S)$이고, 앞의 포함 관계를 $C_R(S)$에 쓰면 $C_R(S) \subseteq C_R(C_R(C_R(S)))$이다.

(iii) $S \subseteq R$이므로 (ii)에 의해 $Z(R) = C_R(R) \subseteq C_R(S)$이다. $x, y \in Z(R)$이면 $x$는 $R$의 모든 원소와 교환되므로 $xy = yx$이고, (i)과 합쳐 $Z(R)$은 단위원을 갖는 가환환이다. $Z(R) = R$이라는 것은 모든 $x, y \in R$에서 $xy = yx$라는 것이다.

(iv) $x \in C_R(S)$이면 모든 $s \in S$에서 $\varphi(x)\varphi(s) = \varphi(xs) = \varphi(sx) = \varphi(s)\varphi(x)$이므로 $\varphi(C_R(S)) \subseteq C_{R'}(\varphi(S))$이다. [[ring-homomorphism|환 준동형]]의 (6)의 (iii)에 의해 $\varphi^{-1}$도 환 동형사상이므로 같은 포함 관계를 $\varphi^{-1}$과 $\varphi(S)$에 쓰면 $\varphi^{-1}(C_{R'}(\varphi(S))) \subseteq C_R(S)$이고, $\varphi$를 취하면 반대쪽 포함 관계이다. $S = R$이면 $\varphi(R) = R'$이므로 $\varphi(Z(R)) = Z(R')$이다.

**2의 증명.** $s \in S$이면 $xs = sx$이다. 왼쪽과 오른쪽에 $x^{-1}$을 곱하면 $x^{-1}(xs)x^{-1} = sx^{-1}$이고 $x^{-1}(sx)x^{-1} = x^{-1}s$이므로 $sx^{-1} = x^{-1}s$이다.

**3의 증명.** (i) 덧셈군은 그대로이므로 $0$과 $-x$가 같다. $x, y, z \in R$이면
$$
\begin{aligned}
(x \ast y) \ast z &= z(yx) = (zy)x \\
&= x \ast (y \ast z), \\
x \ast (y + z) &= (y + z)x = yx + zx \\
&= x \ast y + x \ast z, \\
(x + y) \ast z &= z(x + y) = zx + zy \\
&= x \ast z + y \ast z
\end{aligned}
$$
이고 $1 \ast x = x1 = x = 1x = x \ast 1$이다. 따라서 $R^{\mathrm{op}}$는 단위원 $1 \ne 0$을 갖는 환이다. 순서를 두 번 바꾸면 처음의 곱이므로 $(R^{\mathrm{op}})^{\mathrm{op}} = R$이다. $R^{\mathrm{op}} = R$이라는 것은 모든 $x, y$에서 $yx = xy$라는 것이다.

(ii) $x \ast y = 1$이고 $y \ast x = 1$이라는 것은 $yx = 1$이고 $xy = 1$이라는 것이므로 가역원과 역원이 같다. $x \ast s = s \ast x$라는 것은 $sx = xs$라는 것이므로 중심화가 같고, $S = R$로 두면 중심이 같다.

(iii) $I$가 $(R, +)$의 부분군일 때, 모든 $r \in R$, $a \in I$에서 $r \ast a \in I$라는 것은 $ar \in I$라는 것이다. 곧 $R^{\mathrm{op}}$의 왼쪽 아이디얼은 정확히 $R$의 오른쪽 아이디얼이다. 이것을 $R^{\mathrm{op}}$에 쓰고 $(R^{\mathrm{op}})^{\mathrm{op}} = R$을 쓰면 $R$의 왼쪽 아이디얼은 정확히 $R^{\mathrm{op}}$의 오른쪽 아이디얼이다. 양쪽 아이디얼은 왼쪽 아이디얼이면서 오른쪽 아이디얼인 것이므로 두 환에서 같다.

(iv) $R'^{\mathrm{op}}$의 곱도 $\ast$로 쓰면, 모든 $x, y$에서 $\varphi(x \ast y) = \varphi(x) \ast \varphi(y)$라는 것은 $\varphi(yx) = \varphi(y)\varphi(x)$라는 것이고, $x$, $y$가 모든 원소를 지나므로 이것은 $\varphi$가 $R$과 $R'$의 곱을 보존한다는 것이다. 덧셈은 두 경우에 같다. 전단사라는 조건도 같으므로 동형에 관한 문장이 따른다. 환 준동형 $R^{\mathrm{op}} \to R'$의 곱에 관한 조건은 $\varphi(x \ast y) = \varphi(x)\varphi(y)$, 곧 $\varphi(yx) = \varphi(x)\varphi(y)$이고, $x$와 $y$의 이름을 바꾸면 진술의 조건이다.

**4의 증명.** $ee = e$이므로 $e(exe) = exe = (exe)e$이다. 거꾸로 $ex = x = xe$이면 $exe = (ex)e = xe = x$이므로 $x \in eRe$이다. $0 = e0e \in eRe$이고, $x, y \in eRe$이면 $e(x - y) = ex - ey = x - y$, $e(xy) = (ex)y = xy$이며 오른쪽에서도 같으므로 $x - y, xy \in eRe$이다. 부분환의 (2)에 의해 $eRe$는 부분환이다. $e = eee \in eRe$는 $eRe$의 모든 $x$에서 $ex = x = xe$이므로 곱셈의 항등원이고, $e \ne 0$이면 $eRe$는 단위원 $e$를 갖는 환이다.

**5의 증명.** [[direct-product-of-rings|환의 직곱]]의 (8)에 의해 $\prod_{k=1}^{n} R_k$는 단위원을 갖는 환이고 곱을 성분마다 한다. 모든 $g(k)$가 $Z(R_k)$에 속하면 모든 $h$에서 $(gh)(k) = g(k)h(k) = h(k)g(k) = (hg)(k)$이므로 $g$는 중심에 속한다. 거꾸로 $g$가 중심에 속하고 $a \in R_k$이면, $k$번째 성분이 $a$이고 나머지 성분이 $0$인 $h$에서 $gh = hg$의 $k$번째 성분이 $g(k)a = ag(k)$이므로 $g(k) \in Z(R_k)$이다. 반대환의 두 곱은 모두 $k$번째 성분이 $h(k)g(k)$이므로 둘째 등식이 성립한다.

**6의 증명.** (i) [[tensor-algebra|텐서 대수]]의 $R$-대수의 정의에 의해 모든 $c \in k$, $a \in A$에서 $\eta(c)a = a\eta(c)$이므로 $\eta(k) \subseteq Z(A)$이다. $c \ne 0$이면 $\eta(c)\eta(c^{-1}) = \eta(1) = 1 \ne 0$이므로 $\eta(c) \ne 0$이다. 환 준동형의 (2)에 의해 $\eta$는 단사이다. 텐서 대수의 (1)의 (i)에 의해 $A$는 $ca = \eta(c)a$로 $k$-가군이고, [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (1)에 의해 $k$ 위의 벡터공간이다.

(ii) $B$가 스칼라배에 닫혀 있고 $1 \in B$이면 $c = c1 \in B$이다. 거꾸로 $k \subseteq B$인 부분환이면 $1 \in B$이고 $cb$는 $B$의 두 원소의 곱이므로 $B$에 속한다. 부분대수 $B$는 부분환의 (5)의 (i)에 의해 단위원 $1$을 갖는 환이고, $k$의 원소는 $B$의 원소와 교환되므로 $c$를 $c$로 보내는 함수는 구조 사상이다. $C_A(S)$는 (1)의 (i)에 의해 $1$을 품는 부분환이고 (1)의 (iii)에 의해 $k \subseteq Z(A) \subseteq C_A(S)$이다. $S = A$이면 $Z(A)$이다.

(iii) $\eta(k) \subseteq Z(A) = Z(A^{\mathrm{op}})$이고, $c, d \in k$이면 $\eta(cd) = \eta(dc) = \eta(d)\eta(c) = \eta(c) \ast \eta(d)$이므로 $\eta$는 $\eta(1) = 1$인 환 준동형 $k \to A^{\mathrm{op}}$이다. $\eta(c) \ast a = a\eta(c) = \eta(c)a$이므로 스칼라배가 같다. $e \ne 0$이 멱등원이면 $ce = e(c1)e \in eAe$이고 $(ce)(de) = cd\,e$, $1e = e$이다. $x \in eAe$이면 $(ce)x = c(ex) = cx$이고 $x(ce) = c(xe) = cx$이므로 $c$를 $ce$로 보내는 함수는 구조 사상이고 그 스칼라배는 $A$의 것이다.

(iv) $I$가 왼쪽 아이디얼이면 $ca = (c1)a \in I$이고, 오른쪽 아이디얼이면 $ca = a(c1) \in I$이다. $I$는 덧셈의 부분군이므로 부분공간이다. $I$가 진아이디얼이면 [[quotient-ring|몫환]]의 (4)의 (ii)에 의해 $A/I$는 단위원 $1 + I$를 갖는 환이고, 표준 준동형 $\pi$는 몫환의 (5)에 의해 전사인 환 준동형이다. $\pi \circ \eta$는 $1$을 $1 + I$로 보내는 환 준동형이고, $c + I$는 모든 $a + I$와 교환되므로 구조 사상이다. $\pi$가 두 구조 사상을 잇고 $1$을 $1 + I$로 보내므로 $k$-대수 준동형이다.

(v) $c$를 $i$번째 성분이 $c1 \in A_i$인 원소로 보내는 함수는 환의 직곱의 (8)의 (iv)에 의해 환 준동형이고 $1$을 $1$로 보낸다. 그 값은 (5)에 의해 중심에 속하고, 이것이 주는 스칼라배는 성분마다의 것이다.
:::

## 예시와 반례

:::example[$2 \times 2$ 행렬환의 왼쪽 아이디얼과 오른쪽 아이디얼]
환 $M_2(\mathbb{R})$([[ring-examples|환의 예]]의 (5))에서 둘째 열이 $0$인 행렬 전체를 $L$이라 하겠습니다.
$$
\begin{pmatrix} a & b \\ c & d \end{pmatrix}
\begin{pmatrix} x & 0 \\ y & 0 \end{pmatrix}
=
\begin{pmatrix} ax + by & 0 \\ cx + dy & 0 \end{pmatrix}
$$
이므로 $L$은 왼쪽 아이디얼입니다. 그러나
$$
\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}
\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}
=
\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}
$$
은 $L$에 속하지 않으므로 $L$은 오른쪽 아이디얼이 아닙니다. (3)의 (iii)에 의해 $L$은 $M_2(\mathbb{R})^{\mathrm{op}}$의 오른쪽 아이디얼이고 왼쪽 아이디얼은 아닙니다.
:::

:::example[대각행렬 하나의 중심화]
$M_2(\mathbb{R})$에서 $s = \begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}$라 하겠습니다.
$$
\begin{aligned}
\begin{pmatrix} a & b \\ c & d \end{pmatrix} s &= \begin{pmatrix} a & 2b \\ c & 2d \end{pmatrix}, \\
s \begin{pmatrix} a & b \\ c & d \end{pmatrix} &= \begin{pmatrix} a & b \\ 2c & 2d \end{pmatrix}
\end{aligned}
$$
이므로 둘이 같은 것은 정확히 $b = 0$이고 $c = 0$일 때입니다. 곧 $C_{M_2(\mathbb{R})}(s)$는 대각행렬 전체입니다. 대각행렬끼리는 교환되므로 $C_{M_2(\mathbb{R})}(C_{M_2(\mathbb{R})}(s))$는 대각행렬 전체를 포함하고, $s$가 대각행렬이므로 (1)의 (ii)에 의해 $C_{M_2(\mathbb{R})}(s)$에 포함됩니다. 따라서 이것도 대각행렬 전체입니다.
:::

:::counterexample[부분환 $eRe$가 $R$의 단위원을 품지 않을 수 있다]
$M_2(\mathbb{R})$에서 $e = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$은 멱등원이고
$$
e \begin{pmatrix} a & b \\ c & d \end{pmatrix} e = \begin{pmatrix} a & 0 \\ 0 & 0 \end{pmatrix}
$$
입니다. $eM_2(\mathbb{R})e$는 단위원이 $e$인 환이고 $\mathbb{R}$과 동형이지만, $M_2(\mathbb{R})$의 단위원은 여기에 속하지 않습니다. 일반으로 $1 \in eAe$이면 $e = e1 = 1$이므로, $e \ne 1$이면 $eAe$는 (6)의 (ii)의 뜻에서 $A$의 부분대수가 아닙니다. (6)의 (iii)의 구조 사상이 $c$를 $c1$이 아니라 $ce$로 보내는 까닭이 이것입니다.
:::

## 확인 질문

:::check[$R$이 가환환이면 $C_R(S)$와 $R^{\mathrm{op}}$는 무엇인가?]
모든 원소가 서로 교환되므로 $S$가 무엇이든 $C_R(S) = R$이고, (3)의 (i)에 의해 $R^{\mathrm{op}} = R$입니다. 왼쪽 아이디얼, 오른쪽 아이디얼, 양쪽 아이디얼의 구별도 없어집니다.
:::

:::check[$x$와 $y$가 모두 $s$와 교환되면 $x$와 $y$는 서로 교환되는가?]
그렇지 않을 수 있습니다. $s = 1$이면 $C_R(1) = R$이므로, $R$이 가환환이 아니면 $1$과는 교환되지만 서로는 교환되지 않는 $x$, $y$가 있습니다. (1)의 (i)이 말하는 것은 $x + y$와 $xy$가 다시 $s$와 교환된다는 것뿐입니다.
:::
