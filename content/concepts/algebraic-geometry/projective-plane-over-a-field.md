---
title: 체 위의 사영평면
title_en: Projective Plane over a Field
aliases: [사영평면, 사영직선, 동차좌표, 체 위의 사영직선, projective plane, projective line, homogeneous coordinates]
kind: definition
field: algebraic-geometry
msc: ["51A05", "14N05"]
level: undergrad
summary: 체의 원소 세 개의 열 가운데 모두 0은 아닌 것을 0이 아닌 상수배끼리 하나로 묶은 것을 점으로 하는 집합이 사영평면이다. 보통의 좌표평면에 무한원점을 더한 것과 같고, 유한체 위에서는 점의 개수를 셀 수 있다.
requires: [set-operations, injective-surjective-bijective, image-and-preimage, equivalence-relation, equivalence-class, equivalence-classes-equal-iff-related, operation-on-equivalence-classes, finite-set, number-of-elements-is-unique, disjoint-union-count, subset-of-finite-set, image-of-finite-set, field, ring-homomorphism, matrix-over-a-ring, vector-space-over-a-field, span-and-independence-over-a-field, dimension-over-a-field, basis-over-a-field, number-of-elements-of-finite-vector-space]
sources:
  - ref: hefferon-linear-algebra
    loc: "4장의 Topic: Projective Geometry, src/det/projplane.tex:154–174(점과 동차좌표. 한 점의 세 대표를 적은 예 :160–174), :312–339(유클리드 평면과 무한원점), 연습문제 :718–734"
    checked: original
    note: "출처는 실수 위에서만 다루고, 0 이 아닌 벡터 v 의 0 이 아닌 실수배 전체의 집합을 사영평면의 점이라 하며 v 를 'homogeneous coordinate vector' 라 부른다. 이 항목은 같은 정의를 아무 체에서 하고 점을 동치관계의 동치류로 적는다. (3)은 출처가 평면 z = 1 로 설명하는 것이고, 연습문제 :718–734 의 답이 셋째 좌표로 나누는 식이다. 예시 '같은 점의 여러 이름'과 같은 종류의 예가 :160–174 에 있다."
  - ref: traves-converse-pascal
    loc: "2절 Projective Geometry, p.6–7; Exercise 5 의 5 (a), p.7"
    checked: original
    note: "출처는 실수 위에서 상수배의 동치관계로 점을 정하고 [x : y : z] 로 쓴다. 셋째 좌표가 0 이 아닌 점은 보통의 평면의 점, 0 인 점은 무한원점이라는 (3)의 설명도 같다. 복소수 위의 사영공간은 1차원 부분공간의 집합으로 적는다. 예시 '실수 위에서 단위구면의 점으로 보기'는 Exercise 5 의 5 (a)의 물음과 같은 내용이다."
  - ref: mathlib4-projective-space
    loc: "Projectivization/Basic.lean:41–48(정의), :112·:118(같은 점), :180(1차원 부분공간), :209–229(사상이 정하는 함수); Projectivization/Constructions.lean:64–67, Projectivization/Independence.lean:111–118(같은 점의 판정); Projectivization/Cardinality.lean:64, :88, :99, :104, :125(원소의 개수)"
    checked: original
    note: "출처는 나눗셈환 위의 아무 벡터공간에서 정의한다. (1)의 (i)은 mk_eq_mk_iff, (1)의 (ii)에서 n = 3 인 경우는 mk_eq_mk_iff_crossProduct_eq_zero, 두 점이 다른 것이 대표의 일차독립과 같다는 것은 independent_pair_iff_ne 와 independent_mk_iff_LinearIndependent, (2)는 equivSubmodule, (4)는 card_of_finrank 와 card_of_finrank_two 에 해당한다. 출처는 0 이 아닌 벡터의 개수를 가역원의 개수로 나누어 세고, 이 항목은 (3)의 두 조각을 센다."
  - ref: borisov-adventures-algebraic-geometry
    loc: "3절 Irreducible components. Dimension theory. Projective spaces., Definition 3.7, p.10; ℂP² 을 나누는 문단, p.12"
    checked: original
    note: "출처는 복소수 위에서 (n + 1)개의 좌표로 정의하고 점을 (x₀ : … : xₙ) 로 쓴다. 좌표 하나가 0 이 아닌 점을 그 좌표가 1 이 되게 하나로 고르는 것이 (3)에 해당한다. p.12 는 ℂP² 에서 첫 좌표가 0 인 점 전체가 ℂP¹ 의 사본인 무한원직선이고, 일반으로 ℂPⁿ 이 ℂⁿ 과 ℂPⁿ⁻¹ 의 서로소인 합집합이라고 적는다. (3)과 같은 나누기이고, 이 항목은 셋째 좌표로 나눈다."
  - ref: chen-napkin
    loc: "Affine and projective plane curves 장, The projective line 절, tex/alg-geom/affine-projective.tex:265–271; Projective plane curves 절, :325–327"
    checked: original
    note: "출처는 복소수 위의 사영직선과 사영평면을 원점을 뺀 벡터 전체를 상수배의 관계로 나눈 몫으로 정한다."
  - ref: judson-abstract-algebra
    loc: "1.4절 Exercises, Exercise 29, p.15–16"
    checked: original
    note: "연습문제는 원점을 뺀 실평면에서 상수배의 관계가 동치관계임을 보이게 하고, 그 동치관계가 정하는 것을 사영직선이라 부른다. 이 항목의 ℙ¹(k) 에서 k 가 실수체인 경우이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$k$가 [[field|체]]라 하자. $k^{\times}$는 $k$의 $0$이 아닌 원소의 집합이고, $k^n$과 그 연산은 [[vector-space-over-a-field|체 위의 벡터공간]]의 (3)의 것이다. 부분공간, 생성 $\operatorname{span}_k$, 일차독립은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 것이고, $1$차원은 [[dimension-over-a-field|체 위의 차원]]의 것이다. 원소의 개수 $|A|$는 [[number-of-elements-is-unique|원소의 개수]]의 것이다.

$n$이 $2$나 $3$이라 하자. $v, w \in k^n - \{0\}$에 대하여 $v = cw$인 $c \in k^{\times}$이 있을 때, 그리고 그때에만 $v \sim w$라 하자. $\sim$은 $k^n - \{0\}$ 위의 [[equivalence-relation|동치관계]]이다. $v$의 [[equivalence-class|동치류]]를 $[v]$로 쓴다.

- $n = 3$일 때 동치류 전체의 집합을 **$k$ 위의 사영평면**(projective plane over $k$)이라 하고 $\mathbb{P}^2(k)$로 쓴다. $v = (a, b, c)$이면 $[v]$를 $[a : b : c]$로도 쓴다.
- $n = 2$일 때 동치류 전체의 집합을 **$k$ 위의 사영직선**(projective line over $k$)이라 하고 $\mathbb{P}^1(k)$로 쓴다. $v = (a, b)$이면 $[v]$를 $[a : b]$로도 쓴다.

두 집합의 원소를 **점**이라 한다. $P = [v]$일 때 $v$를 점 $P$의 **대표**라 하고, $v$의 좌표들을 $P$의 **동차좌표**(homogeneous coordinates)라 한다. $[0 : 0 : 0]$과 $[0 : 0]$은 정의하지 않는다. $\mathbb{P}^2(k)$의 점 가운데 셋째 좌표가 $0$인 것을 $\mathbb{P}^2(k)$의 **무한원점**이라 한다. 대표를 바꾸면 모든 좌표에 같은 $c \in k^{\times}$이 곱해지므로, 어느 좌표가 $0$인지는 대표와 무관하다.

다음이 성립한다. (1)과 (2)에서 $n$은 $2$나 $3$이다.

1. (같은 점) $v, w \in k^n - \{0\}$이라 하자.
   - (i) $[v] = [w]$인 것은 정확히 $v = cw$인 $c \in k^{\times}$이 있을 때이고, 그런 $c$는 하나뿐이다.
   - (ii) $[v] = [w]$인 것은 정확히 모든 $i, j \in \{1, \dots, n\}$에서 $v_i w_j = v_j w_i$일 때이다.
   - (iii) $[v] \ne [w]$인 것은 정확히 열 $v, w$가 일차독립일 때이다.
2. ($1$차원 부분공간) $v \in k^n - \{0\}$이면 $[v] = \operatorname{span}_k(v) - \{0\}$이다. 점 $P$를 $P \cup \{0\}$으로 보내는 함수는 점 전체의 집합에서 $k^n$의 $1$차원 부분공간 전체의 집합으로 가는 전단사이고, $[v]$를 $\operatorname{span}_k(v)$로 보낸다.
3. (좌표평면과 무한원점)
   - (i) $(x, y) \in k^2$을 $[x : y : 1]$로 보내는 함수 $k^2 \to \mathbb{P}^2(k)$는 단사이고, 그 상은 무한원점이 아닌 점 전체의 집합이다. $c \ne 0$이면 $[a : b : c] = [ac^{-1} : bc^{-1} : 1]$이다.
   - (ii) $[a : b]$를 $[a : b : 0]$으로 보내는 함수 $\mathbb{P}^1(k) \to \mathbb{P}^2(k)$는 (대표와 무관하게 정해지고) 단사이며, 그 상은 무한원점 전체의 집합이다.
   - (iii) $x \in k$를 $[x : 1]$로 보내는 함수 $k \to \mathbb{P}^1(k)$는 단사이고, 그 상은 $\mathbb{P}^1(k) - \{[1 : 0]\}$이다.
4. (점의 개수) $k$가 원소가 $q$개인 유한집합이면 $|\mathbb{P}^1(k)| = q + 1$이고 $|\mathbb{P}^2(k)| = q^2 + q + 1$이다. $k$가 유한집합이 아니면 $\mathbb{P}^1(k)$와 $\mathbb{P}^2(k)$도 유한집합이 아니다. 어느 체에서나 $[1 : 0]$, $[0 : 1]$, $[1 : 1]$은 $\mathbb{P}^1(k)$의 서로 다른 세 점이다.
5. (다른 체로 옮기기) $K$가 체이고 $\iota : k \to K$가 $\iota(1) = 1$인 [[ring-homomorphism|환 준동형]]이라 하자. $\iota$는 단사이고, $[v]$를 $[\iota(v)]$로 보내는 함수 $\mathbb{P}^2(k) \to \mathbb{P}^2(K)$는 (대표와 무관하게 정해지고) 단사이다. 여기서 $\iota(v)$는 [[matrix-over-a-ring|환 위의 행렬]]의 (6)에서처럼 좌표마다 $\iota$로 옮긴 것이다. 이 함수의 $P$에서의 값을 $\iota(P)$로 쓴다. $\mathbb{P}^1$에서도 같다.
:::

:::english
Let $k$ be a field. Here $k^{\times}$ is the set of nonzero elements of $k$, and $k^n$ with its operations is that of (3) of the entry on vector spaces over a field. Subspaces, the span $\operatorname{span}_k$ and linear independence are those of the entry on span and independence over a field, and one-dimensionality is that of the entry on dimension over a field. The number of elements $|A|$ is that of its entry.

Let $n$ be $2$ or $3$. For $v, w \in k^n - \{0\}$ put $v \sim w$ if and only if there is $c \in k^{\times}$ with $v = cw$. The relation $\sim$ is an equivalence relation on $k^n - \{0\}$. We write $[v]$ for the equivalence class of $v$.

- For $n = 3$ the set of all equivalence classes is called the **projective plane over $k$** and is written $\mathbb{P}^2(k)$. If $v = (a, b, c)$, we also write $[a : b : c]$ for $[v]$.
- For $n = 2$ the set of all equivalence classes is called the **projective line over $k$** and is written $\mathbb{P}^1(k)$. If $v = (a, b)$, we also write $[a : b]$ for $[v]$.

The elements of the two sets are called **points**. If $P = [v]$, then $v$ is called a **representative** of the point $P$, and the coordinates of $v$ are called **homogeneous coordinates** of $P$. We do not define $[0 : 0 : 0]$ or $[0 : 0]$. A point of $\mathbb{P}^2(k)$ whose third coordinate is $0$ is called a **point at infinity** of $\mathbb{P}^2(k)$. A change of representative multiplies all coordinates by the same $c \in k^{\times}$, so which coordinates are $0$ does not depend on the representative.

The following hold. In (1) and (2), $n$ is $2$ or $3$.

1. (Equal points) Let $v, w \in k^n - \{0\}$.
   - (i) $[v] = [w]$ exactly when there is $c \in k^{\times}$ with $v = cw$, and then there is only one such $c$.
   - (ii) $[v] = [w]$ exactly when $v_i w_j = v_j w_i$ for all $i, j \in \{1, \dots, n\}$.
   - (iii) $[v] \ne [w]$ exactly when the list $v, w$ is linearly independent.
2. (One-dimensional subspaces) If $v \in k^n - \{0\}$, then $[v] = \operatorname{span}_k(v) - \{0\}$. The function that sends a point $P$ to $P \cup \{0\}$ is a bijection from the set of all points to the set of all one-dimensional subspaces of $k^n$, and it sends $[v]$ to $\operatorname{span}_k(v)$.
3. (The coordinate plane and the points at infinity)
   - (i) The function $k^2 \to \mathbb{P}^2(k)$ that sends $(x, y) \in k^2$ to $[x : y : 1]$ is injective, and its image is the set of all points that are not points at infinity. If $c \ne 0$, then $[a : b : c] = [ac^{-1} : bc^{-1} : 1]$.
   - (ii) The function $\mathbb{P}^1(k) \to \mathbb{P}^2(k)$ that sends $[a : b]$ to $[a : b : 0]$ is well defined (it does not depend on the representative) and injective, and its image is the set of all points at infinity.
   - (iii) The function $k \to \mathbb{P}^1(k)$ that sends $x \in k$ to $[x : 1]$ is injective, and its image is $\mathbb{P}^1(k) - \{[1 : 0]\}$.
4. (Number of points) If $k$ is a finite set with $q$ elements, then $|\mathbb{P}^1(k)| = q + 1$ and $|\mathbb{P}^2(k)| = q^2 + q + 1$. If $k$ is not a finite set, then $\mathbb{P}^1(k)$ and $\mathbb{P}^2(k)$ are not finite sets either. Over every field, $[1 : 0]$, $[0 : 1]$ and $[1 : 1]$ are three distinct points of $\mathbb{P}^1(k)$.
5. (Passing to another field) Let $K$ be a field and $\iota : k \to K$ a ring homomorphism with $\iota(1) = 1$. Then $\iota$ is injective, and the function $\mathbb{P}^2(k) \to \mathbb{P}^2(K)$ that sends $[v]$ to $[\iota(v)]$ is well defined and injective. Here $\iota(v)$ is $v$ carried by $\iota$ coordinate by coordinate, as in (6) of the entry on matrices over a ring. We write $\iota(P)$ for the value of this function at $P$. The same holds for $\mathbb{P}^1$.
:::

## 직관

방 한가운데에 눈을 두고 앞을 본다고 합시다. 눈에서 나간 시선 하나 위에 놓인 것들은 모두 한 점으로 보입니다. 사영평면의 점은 이런 시선입니다. $k^3$에서 원점을 지나는 직선 하나가 점 하나이고, 그 직선 위의 $0$이 아닌 벡터는 어느 것이나 그 점의 이름으로 쓸 수 있습니다. 다만 우리의 시선은 앞뒤를 구별하지 않습니다. $v$와 $-v$는 같은 점입니다.

눈앞에 유리창 $z = 1$을 세워 보면 (3)이 보입니다. 유리창과 만나는 시선은 만나는 자리 $(x, y, 1)$로 이름을 붙일 수 있고, 이것이 보통의 좌표평면입니다. 유리창과 나란한 시선은 유리창과 만나지 않습니다. 이런 시선이 무한원점이고, $z = 0$ 안의 방향이므로 다시 사영직선 하나만큼 있습니다.

좌표 세 개를 쓰지만 뜻이 있는 것은 비입니다. 그래서 "첫째 좌표가 $2$이다"는 점에 대한 말이 되지 못하고, "첫째 좌표가 $0$이다"나 "첫째 좌표가 둘째 좌표의 두 배이다"는 점에 대한 말이 됩니다. 어떤 말이 점에 대한 말인지는 대표를 $c$배로 바꾸어 보면 알 수 있습니다.

## 증명

:::idea
$[v] = \operatorname{span}_k(v) - \{0\}$이라는 등식이 (1)과 (2)를 준다. (3)은 $0$이 아닌 셋째 좌표를 $1$로 맞추는 것이고, (4)는 (3)의 두 조각을 세는 것이다.
:::

:::hint
$v_i w_j = v_j w_i$가 모든 $i$, $j$에서 성립하고 $w_i \ne 0$이면 $v = (v_i w_i^{-1}) w$입니다.
:::

:::proof
**동치관계.** $v = 1v$이므로 반사적이다. $v = cw$이고 $c \in k^{\times}$이면 $w = c^{-1}v$이므로 대칭적이다. $v = cw$, $w = dx$이면 $v = (cd)x$이고 $cd \ne 0$이므로 추이적이다. $c \in k^{\times}$이면 $cv_i = 0$인 것은 정확히 $v_i = 0$일 때이므로 어느 좌표가 $0$인지는 대표와 무관하다.

**(1)** (i) 앞부분은 [[equivalence-classes-equal-iff-related|동치류가 같을 조건]]이다. $cw = c'w$이면 $(c - c')w = 0$이고 $w \ne 0$이므로 [[vector-space-over-a-field|체 위의 벡터공간]]의 (1)의 (ii)에 의해 $c = c'$이다.

(ii) $v = cw$이면 $v_i w_j = cw_i w_j = v_j w_i$이다. 거꾸로 모든 $i$, $j$에서 $v_i w_j = v_j w_i$라 하자. $w \ne 0$이므로 $w_i \ne 0$인 $i$가 있다. $c = v_i w_i^{-1}$이라 하면 모든 $j$에서 $v_j = v_j w_i w_i^{-1} = v_i w_j w_i^{-1} = cw_j$이므로 $v = cw$이다. $v \ne 0$이므로 $c \ne 0$이고, (i)에 의해 $[v] = [w]$이다.

(iii) $w \ne 0$이므로 길이 $1$인 열 $w$는 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 (3)의 (iii)에 의해 일차독립이다. 같은 항목의 (4)의 (i)에 의해 열 $w, v$가 일차독립인 것은 정확히 $v \notin \operatorname{span}_k(w)$일 때이고, 두 벡터의 순서를 바꾸어도 일차독립인지는 달라지지 않는다. $v \in \operatorname{span}_k(w)$이면 $v = cw$이고 $v \ne 0$이므로 $c \ne 0$이다. 따라서 (i)에 의해 $v \in \operatorname{span}_k(w)$인 것은 정확히 $[v] = [w]$일 때이다.

**(2)** $\operatorname{span}_k(v) = \{cv : c \in k\}$이고 $cv = 0$인 것은 정확히 $c = 0$일 때이므로 $\operatorname{span}_k(v) - \{0\} = \{cv : c \in k^{\times}\} = [v]$이다. $v$ 하나로 된 열은 일차독립이므로 $\operatorname{span}_k(v)$의 [[basis-over-a-field|기저]]이고, $[v] \cup \{0\} = \operatorname{span}_k(v)$는 $1$차원이다. $P \cup \{0\} = Q \cup \{0\}$이면 $0$을 빼어 $P = Q$이므로 단사이다. $W$가 $1$차원 부분공간이면 벡터 하나로 된 기저 $v$가 있고 $v \ne 0$이며 $W = \operatorname{span}_k(v)$이므로 전사이다.

**(3)** (i) $[x : y : 1] = [x' : y' : 1]$이면 (1)의 (i)에 의해 $(x, y, 1) = c(x', y', 1)$인 $c$가 있고, 셋째 좌표에서 $c = 1$이므로 $x = x'$, $y = y'$이다. $[x : y : 1]$은 무한원점이 아니다. $c \ne 0$이면 $(a, b, c) = c(ac^{-1}, bc^{-1}, 1)$이므로 $[a : b : c] = [ac^{-1} : bc^{-1} : 1]$이고, 무한원점이 아닌 점은 모두 상에 속한다.

(ii) $(a, b) \ne (0, 0)$이면 $(a, b, 0) \ne 0$이고, $c \in k^{\times}$에 대하여 $(a, b) = c(a', b')$인 것은 정확히 $(a, b, 0) = c(a', b', 0)$일 때이다. 따라서 [[operation-on-equivalence-classes|동치류 위의 연산]]의 (1)에 의해 함수가 정해지고, (1)의 (i)에 의해 단사이다. 무한원점 $[a : b : 0]$에서는 $(a, b) \ne (0, 0)$이므로 상은 무한원점 전체이다.

(iii) $[x : 1] = [x' : 1]$이면 (i)처럼 $x = x'$이다. $[x : 1]$의 둘째 좌표는 $0$이 아니므로 $[1 : 0]$은 상에 없다. $b \ne 0$이면 $[a : b] = [ab^{-1} : 1]$이고, $b = 0$이면 $a \ne 0$이므로 $[a : 0] = [1 : 0]$이다.

**(4)** $|k| = q$라 하자. (3)의 (iii)과 [[image-of-finite-set|유한집합의 상]]의 2에 의해 $\mathbb{P}^1(k) - \{[1 : 0]\}$은 원소가 $q$개이고, [[disjoint-union-count|서로소인 합집합의 원소 개수]]의 1에 의해 $|\mathbb{P}^1(k)| = q + 1$이다. [[number-of-elements-of-finite-vector-space|유한체 위 벡터공간의 원소 개수]]의 (2)에 의해 $|k^2| = q^2$이다. (3)의 (i), (ii)에 의해 $\mathbb{P}^2(k)$는 원소가 $q^2$개인 집합과 $q + 1$개인 집합의 서로소인 합집합이므로 $|\mathbb{P}^2(k)| = q^2 + q + 1$이다.

$\mathbb{P}^1(k)$가 유한집합이면 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 $\{[x : 1] : x \in k\}$도 유한집합이다. 이 집합에서 $k$로 가는, $[x : 1]$을 $x$로 보내는 함수는 전사이므로 유한집합의 상의 4에 의해 $k$는 유한집합이다. $\mathbb{P}^2(k)$가 유한집합이면 (3)의 (ii)의 상도 유한집합이고, 같은 까닭으로 $\mathbb{P}^1(k)$가 유한집합이며, 따라서 $k$도 유한집합이다. 두 진술의 대우가 구하는 것이다.

$[0 : 1]$과 $[1 : 1]$은 (3)의 (iii)의 함수의 $0$과 $1$에서의 값이고 $0 \ne 1$이므로 서로 다르다. 둘 다 $[1 : 0]$이 아니다.

**(5)** $a \in k$이고 $a \ne 0$이면 $\iota(a)\iota(a^{-1}) = \iota(1) = 1 \ne 0$이므로 $\iota(a) \ne 0$이다. 곧 $\operatorname{Ker} \iota = \{0\}$이고 [[ring-homomorphism|환 준동형]]의 (2)에 의해 $\iota$는 단사이다. 그러므로 $v \ne 0$이면 $\iota(v) \ne 0$이다. $v = cw$이고 $c \in k^{\times}$이면 $\iota(v) = \iota(c)\iota(w)$이고 $\iota(c) \ne 0$이므로 $[\iota(v)] = [\iota(w)]$이고, 동치류 위의 연산의 (1)에 의해 함수가 정해진다. $[\iota(v)] = [\iota(w)]$라 하자. (1)의 (ii)에 의해 모든 $i$, $j$에서 $\iota(v_i)\iota(w_j) = \iota(v_j)\iota(w_i)$, 곧 $\iota(v_i w_j) = \iota(v_j w_i)$이다. $\iota$가 단사이므로 $v_i w_j = v_j w_i$이고, 다시 (1)의 (ii)에 의해 $[v] = [w]$이다. $n = 2$에서도 같은 증명이 성립한다.
:::

## 예시와 반례

:::example[같은 점의 여러 이름]
$\mathbb{P}^2(\mathbb{R})$에서 $[2 : 4 : 6] = [1 : 2 : 3] = [\tfrac{1}{3} : \tfrac{2}{3} : 1]$입니다. 그래서 이 점은 좌표평면의 점 $(\tfrac{1}{3}, \tfrac{2}{3})$에 해당합니다. $[2 : 4 : 6]$과 $[2 : 4 : 5]$는 다른 점입니다. (1)의 (ii)에서 $i = 1$, $j = 3$으로 두면 $2 \cdot 5 \ne 2 \cdot 6$입니다.
:::

:::example[원소가 두 개인 체의 일곱 점]
$k = \mathbb{Z}_2$이면 $k^{\times} = \{[1]\}$이므로 점마다 대표가 하나뿐입니다. 원소를 $0$, $1$로 줄여 쓰면 $\mathbb{P}^2(\mathbb{Z}_2)$의 점은 다음 일곱 개입니다.

- 무한원점이 아닌 것: $[0 : 0 : 1]$, $[1 : 0 : 1]$, $[0 : 1 : 1]$, $[1 : 1 : 1]$
- 무한원점: $[1 : 0 : 0]$, $[0 : 1 : 0]$, $[1 : 1 : 0]$

$2^2 = 4$개와 $2 + 1 = 3$개로, (4)의 $2^2 + 2 + 1 = 7$과 맞습니다.
:::

:::example[실수 위에서 단위구면의 점으로 보기]
$k = \mathbb{R}$이면 점마다 길이가 $1$인 대표가 정확히 두 개, $u$와 $-u$가 있습니다. $v$를 $\sqrt{v_1^2 + v_2^2 + v_3^2}$으로 나누면 길이가 $1$이 되고, 길이가 $1$인 두 대표 $u$, $cu$에서는 $c^2 = 1$이기 때문입니다. 그래서 $\mathbb{P}^2(\mathbb{R})$의 점은 단위구면에서 서로 마주 보는 두 점의 짝으로 그릴 수 있습니다. 이 그림은 실수에서의 것입니다. $k = \mathbb{Z}_2$에서는 $(1, 1, 0)$의 좌표의 제곱의 합이 $0$이라 같은 방법으로 나눌 수 없습니다.
:::

:::counterexample[대표마다 값이 달라지는 식]
$[a : b : c]$를 $a + b + c$로 보내려 하면 함수가 되지 않습니다. $\mathbb{P}^2(\mathbb{R})$에서 $[1 : 0 : 0] = [2 : 0 : 0]$인데 값은 $1$과 $2$입니다. 반면 "$a + b + c = 0$인가"는 점마다 정해지는 물음입니다. 대표를 $c'$배 하면 왼쪽도 $c'$배가 되고, $c' \ne 0$이면 $0$인지 아닌지는 바뀌지 않습니다.
:::

:::remark["무한원점"과 "사영평면"의 다른 쓰임]
타원곡선 입문 강의의 무한원점 $\mathbf{o}$는 곡선의 점의 집합에 더한 원소 하나의 이름이고, 이 항목의 무한원점은 셋째 좌표가 $0$인 점들을 모두 가리키는 말입니다. 또 자유군과 피복 공간 강의의 사영평면은 구면에서 마주 보는 점을 붙인 위상공간입니다. 이 항목의 $\mathbb{P}^2(k)$는 위상을 주지 않은 집합이고, 체를 늘 함께 적습니다.
:::

## 확인 질문

:::check[$\mathbb{P}^2(\mathbb{Z}_5)$에서 $[2 : 3 : 1]$과 $[1 : 4 : 3]$은 같은 점입니까?]
같은 점입니다. 원소를 $0$부터 $4$까지의 수로 줄여 쓰고 법 $5$로 계산하면 $3 \cdot (2, 3, 1) = (6, 9, 3) = (1, 4, 3)$입니다. $3$은 $\mathbb{Z}_5$에서 $0$이 아니므로 두 벡터는 서로 상수배입니다.
:::

:::check[점 $P = [x : y : 1]$의 대표 가운데 셋째 좌표가 $1$인 것은 몇 개입니까? 무한원점에서는 어떻습니까?]
하나입니다. 대표는 모두 $(cx, cy, c)$ 꼴이고 셋째 좌표가 $1$이려면 $c = 1$이어야 합니다. 무한원점의 대표는 셋째 좌표가 모두 $0$이므로 그런 대표가 없습니다. (3)의 (i)이 단사라는 것과 상이 무한원점을 피한다는 것이 이 두 답입니다.
:::
