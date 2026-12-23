---
title: 이차곡선의 분류
title_en: Classification of Conics
aliases: [이차곡선의 대칭행렬, 대칭행렬로 보는 이차곡선, 실수 위의 이차곡선, 타원, 쌍곡선, 포물선, classification of plane conics, symmetric matrix of a conic, ellipse, hyperbola, parabola]
kind: theorem
field: algebraic-geometry
msc: ["14N05", "11E04"]
level: undergrad
summary: 표수가 2 가 아닌 체 위의 이차곡선을 대칭행렬로 나타내고 사영변환으로 섞인 항을 없앤다. 행렬의 계수가 3 이면 특이점이 없는 기약 곡선, 2 이면 서로 다른 두 직선이거나 점이 하나뿐인 기약 곡선, 1 이면 겹친 직선이다. 사영변환과 상수배로 구별하면 복소수 위에는 세 가지, 실수 위에는 다섯 가지가 있다.
requires: [field, characteristic-of-a-ring, ring-homomorphism, matrix-product-over-a-ring, invertible-matrix-over-a-field, rank-nullity-over-a-field, polynomial-ring-in-several-variables, total-degree-and-homogeneous-polynomials, quadratic-form-over-a-field, nondegenerate-quadratic-form, diagonalization-of-quadratic-forms, isotropic-quadratic-form, quadratic-forms-over-finite-fields, square-root-exists, complex-field, nth-roots-of-complex-numbers, projective-plane-over-a-field, lines-in-the-projective-plane, projective-transformation, homogenization, plane-algebraic-curve, points-of-a-plane-curve, formal-partial-derivatives, multiplicity-of-a-point-on-a-curve, parametrization-of-a-conic]
proof: full
sources:
  - ref: borisov-adventures-algebraic-geometry
    loc: "7절 Line bundle O(1) on CPⁿ. Maps to projective spaces., 식 (7.2) 뒤의 괄호, p.28; 10절 Cubic curves in CP². Group law., 첫 문단, p.40"
    checked: original
    note: "출처는 복소수 위에서 세 변수의 이차형식이 계수(rank)로 정해지고, 계수가 2 인 이차곡선은 두 직선의 합집합이며 계수가 3 인 이차곡선은 모두 x₀x₂ − x₁² = 0 과 같은 꼴이라고 한 문장으로 적는다. p.40 은 계수가 1 이나 2 이면 식이 x₀² 이나 x₀² + x₁² 이어서 기약이 아니고, 계수가 3 이면 기저를 바꾸어 x₀x₂ − x₁² = 0 이 된다고 적는다. 진술 (6)이 이것에 해당한다."
  - ref: traves-converse-pascal
    loc: "2절 Projective Geometry, Exercise 5의 4, p.7"
    checked: original
    note: "출처는 쌍곡선 xy = 1 을 xy − z² = 0 으로 넓히고 무한원직선과 어디에서 만나는지 묻는다. 진술 (9)에서 무한원점이 둘인 곡선 XY − Z² 이 이것이다."
  - ref: grinberg-algebra-of-rings-and-fields
    loc: "1.5절의 Exercise 1.5.8, p.17–18"
    checked: original
    note: "출처는 이차곡선을 ℝ² 에서 ax² + bxy + cy² + dx + ey + f = 0((a, b, c) ≠ (0, 0, 0))을 만족하는 점의 집합으로 정하고, 두 직선의 합집합이 아닌 것을 'nondegenerate' 라 부른다. 이 항목의 이차곡선은 점의 집합이 아니라 동차다항식이고, '비퇴화'는 이차형식에만 쓴다."
  - ref: chen-napkin
    loc: "Projective varieties 장, The ambient space 절, A conic in CP², or a cone in CC³ 예, tex/alg-geom/proj-var.tex:162–182"
    checked: original
    note: "출처는 x² + y² = z² 을 x = 1 과 y = 1 에서 보면 쌍곡선이고 z = 1 에서 보면 원이라는 것을 보인다. 확인 질문 '사영변환으로 원을 쌍곡선으로 옮길 수 있다면, 둘의 모양이 다른 까닭은 무엇입니까?'와 같은 생각이다. (9)는 자르는 직선을 무한원직선 하나로 고정하고 곡선을 나눈다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$k$가 [[field|체]]이고 [[characteristic-of-a-ring|표수]]가 $2$가 아니라 하자. $S = k[X, Y, Z]$는 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이고, 동차다항식은 [[total-degree-and-homogeneous-polynomials|전체 차수와 동차다항식]], 점과 무한원점은 [[projective-plane-over-a-field|체 위의 사영평면]]의 것이다. 이차곡선, "매개화한다", $C_0 = XZ - Y^2$은 [[parametrization-of-a-conic|기약 이차곡선의 매개화]]의 것이고, 곡선, $\mathbf{Z}_{\mathbb{P}}(F)$, 직선의 식은 [[plane-algebraic-curve|사영평면의 대수곡선]], $F \circ M$은 [[homogenization|동차화]], 특이점은 [[multiplicity-of-a-point-on-a-curve|점에서 곡선의 중복도, 특이점과 접선]]의 것이다. 이차형식, 대칭행렬, $q_A$는 [[quadratic-form-over-a-field|체 위의 이차형식]], 비퇴화는 [[nondegenerate-quadratic-form|비퇴화 이차형식]]의 것이다.

이 항목에서 행렬 $A$의 계수(rank)는 [[rank-nullity-over-a-field|체 위의 차원 정리]]의 (3)의 것이고 늘 $\operatorname{rank} A$로 쓴다. "항의 계수"는 다항식의 계수(coefficient)이다.

**이차곡선의 대칭행렬.** 대칭행렬 $A \in M_{3 \times 3}(k)$에 대하여
$$
\begin{aligned}
C_A = {}&a_{1,1}X^2 + a_{2,2}Y^2 + a_{3,3}Z^2 \\
&+ 2a_{1,2}XY + 2a_{1,3}XZ \\
&+ 2a_{2,3}YZ \in S
\end{aligned}
$$
라 하자. 아래 (1)의 (i)에 의해 이차곡선 $C$마다 $C = C_A$인 대칭행렬 $A \ne O$가 하나 있다. 이것을 **$C$의 대칭행렬**이라 한다.

다음이 성립한다. $C$는 이차곡선이고 $A$는 $C$의 대칭행렬이다.

1. (대칭행렬)
   - (i) $A$에 $C_A$를 대응시키는 함수는 $k$ 위의 $3 \times 3$ 대칭행렬 전체에서 $S$의 $2$차 동차다항식 전체로의 전단사이고, $C_A = 0$인 것은 정확히 $A = O$일 때이다.
   - (ii) 모든 $x \in k^3$에서 $C(x) = q_A(x)$이다.
   - (iii) $M \in GL_3(k)$이고 $c \in k$, $c \ne 0$이면 $C \circ M$의 대칭행렬은 $M^TAM$이고 $cC$의 대칭행렬은 $cA$이다. 두 행렬의 계수는 $\operatorname{rank} A$와 같다.
   - (iv) 점 $[p]$가 $C$의 특이점인 것은 정확히 $Ap = 0$일 때이다.
2. (대각꼴) $a, b, c \in k$가 모두 $0$이 아니고, $\operatorname{rank} A = 3$이면 $C \circ M = aX^2 + bY^2 + cZ^2$, $\operatorname{rank} A = 2$이면 $C \circ M = aX^2 + bY^2$, $\operatorname{rank} A = 1$이면 $C \circ M = aX^2$인 $M \in GL_3(k)$와 $a, b, c$가 있다.
3. ($\operatorname{rank} A = 3$) 다음 네 조건은 서로 동치이다.
   - (가) $\operatorname{rank} A = 3$이다.
   - (나) $q_A$는 비퇴화이다.
   - (다) $C$는 특이점이 없다.
   - (라) $K$가 체이고 $\iota : k \to K$가 $\iota(1) = 1$인 [[ring-homomorphism|환 준동형]]이면 $C^\iota$는 $K$ 위에서 특이점이 없다.

   이때 $C$는 기약이다. $C$ 위에 점이 하나라도 있으면 $C$를 매개화하는 $M \in GL_3(k)$가 있다. 거꾸로 $C$를 매개화하는 $M$이 있으면 $\operatorname{rank} A = 3$이다.
4. ($\operatorname{rank} A = 2$) $\operatorname{rank} A = 2$이면 $C$의 특이점은 정확히 하나이고, 이것을 $P$라 하면 다음 둘 가운데 정확히 하나가 성립한다.
   - (가) $C = LL'$이고 $L$과 $L'$은 $P$에서 만나는 서로 다른 두 직선의 식이다.
   - (나) $C$는 기약이고 $\mathbf{Z}_{\mathbb{P}}(C) = \{P\}$이다.

   (2)에서처럼 $C \circ M = aX^2 + bY^2$이라 하면, (가)인 것은 정확히 $-ab = e^2$인 $e \in k$가 있을 때이다.
5. ($\operatorname{rank} A = 1$) $\operatorname{rank} A = 1$인 것은 정확히 $C = aL^2$인 직선의 식 $L$과 $a \in k$, $a \ne 0$이 있을 때이다. 이때 $C$의 특이점은 그 직선의 점 전체이다. 또 $C$가 서로 다른 두 직선의 식의 곱이면 $\operatorname{rank} A = 2$이다. 따라서 $C$가 기약이 아닌 것은 정확히 (4)의 (가)이거나 $\operatorname{rank} A = 1$일 때이다.
6. (복소수) $k$가 [[complex-field|복소수체]] $\mathbb{C}$이면 $C \circ M$이 $X^2 + Y^2 + Z^2$, $X^2 + Y^2$, $X^2$ 가운데 하나인 $M \in GL_3(\mathbb{C})$가 있다. 셋 가운데 어느 것인지는 차례로 $\operatorname{rank} A = 3, 2, 1$로 정해진다. $C$가 기약인 것은 정확히 $\operatorname{rank} A = 3$일 때이고, 이때 $C$를 매개화하는 $M$이 있다.
7. (실수) $k = \mathbb{R}$이라 하고 다음 다섯 이차곡선을 보자.
   - (ㄱ) $X^2 + Y^2 + Z^2$: 기약이고 그 위에 점이 없다.
   - (ㄴ) $X^2 + Y^2 - Z^2$: 기약이고 그 위의 점 전체는 유한집합이 아니다.
   - (ㄷ) $X^2 + Y^2$: 기약이고 그 위의 점은 하나이다.
   - (ㄹ) $X^2 - Y^2$: 서로 다른 두 직선의 식의 곱이다.
   - (ㅁ) $X^2$: 직선의 식의 제곱이다.

   모든 이차곡선 $C$에 대하여, 이 다섯 가운데 하나인 $D$와 $M \in GL_3(\mathbb{R})$, $\varepsilon \in \{1, -1\}$이 있어 $C \circ M = \varepsilon D$이다. $D$와 $D'$이 다섯 가운데 서로 다른 둘이면 $D \circ M = cD'$인 $M \in GL_3(\mathbb{R})$와 $c \in \mathbb{R}$, $c \ne 0$은 없다. 따라서 $C$마다 $D$는 하나로 정해진다. $C$를 매개화하는 $M$이 있는 것은 정확히 $D$가 (ㄴ)일 때이다.
8. (유한체) $k$가 원소가 $q$개인 유한집합이라 하자.
   - (i) $\operatorname{rank} A = 3$이면 $C$를 매개화하는 $M \in GL_3(k)$가 있고 $C$ 위의 점은 $q + 1$개이다.
   - (ii) $\operatorname{rank} A = 2$이면 $C$ 위의 점은 (4)의 (가)일 때 $2q + 1$개, (나)일 때 $1$개이다.
   - (iii) $\operatorname{rank} A = 1$이면 $C$ 위의 점은 $q + 1$개이다.
9. (타원, 포물선, 쌍곡선) $k = \mathbb{R}$이고 $C$를 매개화하는 행렬이 있다고 하자. $C(X, Y, 0) = aX^2 + bXY + cY^2$이라 쓰면 $a, b, c$는 모두 $0$은 아니다. $C$ 위의 무한원점은 $b^2 - 4ac < 0$이면 없고, $b^2 - 4ac = 0$이면 하나, $b^2 - 4ac > 0$이면 둘이다. 이 세 경우의 $C$를 차례로 **타원**(ellipse), **포물선**(parabola), **쌍곡선**(hyperbola)이라 한다. 이 강의에서 이 세 말은 이 뜻으로만 쓴다. $X^2 + Y^2 - Z^2$은 타원, $X^2 - YZ$는 포물선, $XY - Z^2$은 쌍곡선이다. $C$와 $C'$이 이 세 종류 가운데 어느 것이든 $C \circ M = cC'$인 $M \in GL_3(\mathbb{R})$와 $c \in \mathbb{R}$, $c \ne 0$이 있다.
:::

:::english
Let $k$ be a field whose characteristic is not $2$, and let $S = k[X, Y, Z]$ be the polynomial ring. Homogeneous polynomials are those of the entry on total degree; points and points at infinity are those of the entry on the projective plane over a field. Conics, "parametrizes" and $C_0 = XZ - Y^2$ are those of the entry on the parametrization of an irreducible conic; curves, $\mathbf{Z}_{\mathbb{P}}(F)$ and equations of lines are those of the entry on algebraic curves in the projective plane; $F \circ M$ is that of the entry on homogenization, and singular points are those of the entry on the multiplicity of a point on a curve. Quadratic forms, symmetric matrices and $q_A$ are those of the entry on quadratic forms over a field, and nondegenerate is that of the entry on nondegenerate quadratic forms.

The rank of a matrix $A$ is that of (3) of the entry on the dimension theorem over a field, and is always written $\operatorname{rank} A$ here. (In Korean the same word is also used for the coefficients of a polynomial.)

**The symmetric matrix of a conic.** For a symmetric matrix $A \in M_{3 \times 3}(k)$ we put
$$
\begin{aligned}
C_A = {}&a_{1,1}X^2 + a_{2,2}Y^2 + a_{3,3}Z^2 \\
&+ 2a_{1,2}XY + 2a_{1,3}XZ \\
&+ 2a_{2,3}YZ \in S.
\end{aligned}
$$
By (1)(i) below, for every conic $C$ there is exactly one symmetric matrix $A \ne O$ with $C = C_A$. It is called the **symmetric matrix of $C$**.

The following hold. $C$ is a conic and $A$ is the symmetric matrix of $C$.

1. (Symmetric matrices)
   - (i) The function sending $A$ to $C_A$ is a bijection from the set of all symmetric $3 \times 3$ matrices over $k$ to the set of all homogeneous polynomials of degree $2$ in $S$, and $C_A = 0$ exactly when $A = O$.
   - (ii) $C(x) = q_A(x)$ for all $x \in k^3$.
   - (iii) If $M \in GL_3(k)$ and $c \in k$, $c \ne 0$, then the symmetric matrix of $C \circ M$ is $M^TAM$ and that of $cC$ is $cA$. The ranks of both matrices are equal to $\operatorname{rank} A$.
   - (iv) A point $[p]$ is a singular point of $C$ exactly when $Ap = 0$.
2. (Diagonal shape) There are $M \in GL_3(k)$ and $a, b, c \in k$, all nonzero, such that $C \circ M = aX^2 + bY^2 + cZ^2$ if $\operatorname{rank} A = 3$, $C \circ M = aX^2 + bY^2$ if $\operatorname{rank} A = 2$, and $C \circ M = aX^2$ if $\operatorname{rank} A = 1$.
3. ($\operatorname{rank} A = 3$) The following four conditions are equivalent.
   - (가) $\operatorname{rank} A = 3$.
   - (나) $q_A$ is nondegenerate.
   - (다) $C$ has no singular points.
   - (라) If $K$ is a field and $\iota : k \to K$ is a ring homomorphism with $\iota(1) = 1$, then $C^\iota$ has no singular points over $K$.

   In this case $C$ is irreducible. If there is at least one point on $C$, there is $M \in GL_3(k)$ that parametrizes $C$. Conversely, if some $M$ parametrizes $C$, then $\operatorname{rank} A = 3$.
4. ($\operatorname{rank} A = 2$) If $\operatorname{rank} A = 2$, then $C$ has exactly one singular point, and, calling it $P$, exactly one of the following holds.
   - (가) $C = LL'$, where $L$ and $L'$ are equations of two distinct lines that meet at $P$.
   - (나) $C$ is irreducible and $\mathbf{Z}_{\mathbb{P}}(C) = \{P\}$.

   If $C \circ M = aX^2 + bY^2$ as in (2), then (가) holds exactly when there is $e \in k$ with $-ab = e^2$.
5. ($\operatorname{rank} A = 1$) We have $\operatorname{rank} A = 1$ exactly when there are an equation $L$ of a line and $a \in k$, $a \ne 0$, with $C = aL^2$. In this case the singular points of $C$ are all the points of that line. Moreover, if $C$ is a product of equations of two distinct lines, then $\operatorname{rank} A = 2$. Hence $C$ is not irreducible exactly when (4)(가) holds or $\operatorname{rank} A = 1$.
6. (Complex numbers) If $k = \mathbb{C}$, there is $M \in GL_3(\mathbb{C})$ such that $C \circ M$ is one of $X^2 + Y^2 + Z^2$, $X^2 + Y^2$, $X^2$. Which of the three it is, is determined by $\operatorname{rank} A = 3, 2, 1$, respectively. $C$ is irreducible exactly when $\operatorname{rank} A = 3$, and in this case some $M$ parametrizes $C$.
7. (Real numbers) Let $k = \mathbb{R}$ and consider the following five conics.
   - (ㄱ) $X^2 + Y^2 + Z^2$: it is irreducible and there is no point on it.
   - (ㄴ) $X^2 + Y^2 - Z^2$: it is irreducible and the set of all points on it is not finite.
   - (ㄷ) $X^2 + Y^2$: it is irreducible and there is one point on it.
   - (ㄹ) $X^2 - Y^2$: it is a product of equations of two distinct lines.
   - (ㅁ) $X^2$: it is the square of an equation of a line.

   For every conic $C$ there are $D$, one of these five, $M \in GL_3(\mathbb{R})$ and $\varepsilon \in \{1, -1\}$ with $C \circ M = \varepsilon D$. If $D$ and $D'$ are two different ones among the five, there are no $M \in GL_3(\mathbb{R})$ and $c \in \mathbb{R}$, $c \ne 0$, with $D \circ M = cD'$. Hence $D$ is determined by $C$. There is $M$ that parametrizes $C$ exactly when $D$ is (ㄴ).
8. (Finite fields) Let $k$ be a finite set with $q$ elements.
   - (i) If $\operatorname{rank} A = 3$, there is $M \in GL_3(k)$ that parametrizes $C$, and there are $q + 1$ points on $C$.
   - (ii) If $\operatorname{rank} A = 2$, there are $2q + 1$ points on $C$ in case (4)(가) and $1$ point in case (4)(나).
   - (iii) If $\operatorname{rank} A = 1$, there are $q + 1$ points on $C$.
9. (Ellipses, parabolas and hyperbolas) Let $k = \mathbb{R}$ and suppose that some matrix parametrizes $C$. Write $C(X, Y, 0) = aX^2 + bXY + cY^2$; then $a, b, c$ are not all $0$. There is no point at infinity on $C$ if $b^2 - 4ac < 0$, one if $b^2 - 4ac = 0$, and two if $b^2 - 4ac > 0$. In these three cases $C$ is called an **ellipse**, a **parabola** and a **hyperbola**, respectively. In this course the three words are used only in this sense. $X^2 + Y^2 - Z^2$ is an ellipse, $X^2 - YZ$ is a parabola and $XY - Z^2$ is a hyperbola. Whichever of the three kinds $C$ and $C'$ belong to, there are $M \in GL_3(\mathbb{R})$ and $c \in \mathbb{R}$, $c \ne 0$, with $C \circ M = cC'$.
:::

## 직관

이차곡선의 식에는 항이 여섯 가지 있습니다. $XY$, $XZ$, $YZ$처럼 두 부정원이 섞인 항은 좌표를 잘 바꾸면 없앨 수 있습니다. 완전제곱으로 고치는 일을 되풀이하는 것과 같습니다. 그러고 나면 $X^2$, $Y^2$, $Z^2$의 항만 남고, 그 가운데 계수가 $0$이 아닌 항이 몇 개인지가 $\operatorname{rank} A$입니다. 이 개수는 좌표를 어떻게 바꾸어도 달라지지 않습니다.

특이점은 $Ap = 0$이라는 일차 연립방정식의 해입니다. 그래서 특이점이 있는지는 체를 넓혀도 달라지지 않습니다. 차수가 더 높은 곡선에서는 큰 체로 옮겼을 때 특이점이 새로 생기기도 하지만, 이차곡선에서는 그런 일이 없습니다. 반대로 곡선 위에 점이 있는지, 두 직선으로 쪼개지는지는 체에 따라 달라집니다. $X^2 + Y^2$은 실수 위에서 점이 하나뿐이지만 복소수 위에서는 $(X + iY)(X - iY)$입니다.

'비퇴화'와 '퇴화한다'는 앞의 이차형식 강의에서 이차형식에 쓰던 말입니다. (3)에 의해 $q_A$가 비퇴화인 것과 $C$에 특이점이 없는 것이 같은 뜻이므로, 이차곡선에는 이 말을 따로 정하지 않고 $\operatorname{rank} A$로 말합니다. $C$가 기약이라는 것은 이보다 약한 조건입니다.

표수가 $2$가 아니라는 가정은 $XY$의 항의 계수를 $2a_{1,2}$로 적는 첫걸음부터 쓰입니다. $a_{1,2}$를 얻으려면 $2$로 나누어야 하기 때문입니다. 표수가 $2$이면 섞인 항이 있는 식을 대칭행렬로 나타낼 수 없고, 이 항목은 그 경우를 다루지 않습니다.

## 증명

:::idea
대칭행렬의 대각화로 섞인 항을 없앤 뒤 $0$이 아닌 계수의 개수로 나눈다. 특이점은 $A$의 핵이고, 두 직선의 곱에는 반드시 특이점이 있다. 실수의 다섯 가지는 기약인지, 겹친 인수가 있는지, 점이 몇 개인지로 구별한다. 이 셋은 사영변환과 상수배로 달라지지 않는다.
:::

:::hint
$C$가 두 직선의 식의 곱이면 두 직선이 만나는 점에서 무슨 일이 생깁니까?
:::

:::hint
$ax^2 + by^2 = 0$이고 $y \ne 0$이면 $-ab$는 어떤 원소의 제곱입니까?
:::

:::proof
**(1)의 (i), (ii)의 증명.** $S$의 $2$차 동차다항식은 여섯 단항식 $X^2$, $Y^2$, $Z^2$, $XY$, $XZ$, $YZ$의 일차결합으로 꼭 한 가지로 써진다. $2 \ne 0$이므로 $XY$, $XZ$, $YZ$의 계수를 $2$로 나눈 것이 $a_{1,2}$, $a_{1,3}$, $a_{2,3}$이고, $X^2$, $Y^2$, $Z^2$의 계수가 $a_{1,1}$, $a_{2,2}$, $a_{3,3}$이다. 따라서 $A$와 $C_A$는 서로를 정한다. $a_{i,j} = a_{j,i}$이므로 $X_1 = X$, $X_2 = Y$, $X_3 = Z$로 쓰면
$$
C_A = \sum_{i=1}^{3}\sum_{j=1}^{3} a_{i,j}X_iX_j
$$
이고, $x$를 대입한 값은 [[quadratic-form-over-a-field|체 위의 이차형식]]의 (5)의 $q_A(x)$이다.

**(1)의 (iii)의 증명.** $C \circ M$은 위의 합에서 $X_i$에 $\sum_{r=1}^{3} m_{i,r}X_r$를 대입한 것이다. 전개하면 $X_rX_s$의 자리에 $\sum_{i,j} m_{i,r}a_{i,j}m_{j,s}$, 곧 $M^TAM$의 $(r, s)$ 성분이 온다. [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (5)에 의해 $M^TAM$은 대칭행렬이므로 (i)에 의해 $C \circ M$의 대칭행렬이다. $cC$의 대칭행렬이 $cA$인 것은 정의에서 나온다. [[invertible-matrix-over-a-field|체 위의 가역행렬]]의 (5)의 (iv)에 의해 $M^T$은 가역이므로, $M^TAMx = 0$인 것은 정확히 $A(Mx) = 0$일 때이다. 따라서 $x$를 $Mx$로 보내는 함수는 $\{x \in k^3 : M^TAMx = 0\}$에서 $\{y \in k^3 : Ay = 0\}$으로의 전단사인 선형사상이고, 두 공간의 차원은 같다. 체 위의 차원 정리의 (3)에 의해 $\operatorname{rank}(M^TAM) = \operatorname{rank} A$이다. $cAx = 0$인 것은 정확히 $Ax = 0$일 때이므로 $\operatorname{rank}(cA) = \operatorname{rank} A$이다.

**(1)의 (iv)의 증명.** [[formal-partial-derivatives|형식적 편도함수]]의 (1)과 (2)에 의해 $\partial_XC = 2(a_{1,1}X + a_{1,2}Y + a_{1,3}Z)$이고 $\partial_YC$, $\partial_ZC$도 $A$의 둘째 행, 셋째 행으로 같은 꼴이다. 그러므로 $p$에서의 세 값은 $2Ap$의 성분이다. 표수가 차수 $2$를 나누지 않으므로 점에서 곡선의 중복도의 (6)의 (ii)에 의해 $[p]$가 특이점인 것은 정확히 $2Ap = 0$, 곧 $Ap = 0$일 때이다.

**(2)의 증명.** [[diagonalization-of-quadratic-forms|이차형식의 대각화]]의 (2)의 (iii)에 의해 $M_1^TAM_1$이 대각행렬인 $M_1 \in GL_3(k)$가 있다. (1)의 (iii)에 의해 $C \circ M_1 = a_1X^2 + a_2Y^2 + a_3Z^2$이다. 부정원의 순서를 바꾸는 가역행렬을 $M_1$의 오른쪽에 곱하여 $0$이 아닌 $a_i$가 앞에 오게 한다. 대각행렬의 $0$이 아닌 열은 서로 다른 $e_i$의 $0$이 아닌 상수배이므로 일차독립이고, 그 개수가 대각행렬의 계수이다. (1)의 (iii)에 의해 이 개수는 $\operatorname{rank} A$이다. $A \ne O$이므로 $\operatorname{rank} A \ge 1$이다.

**(3)의 증명.** (가)는 체 위의 차원 정리의 (3)에 의해 $Ap = 0$인 $p$가 $0$뿐이라는 것이고, (1)의 (iv)에 의해 이것은 (다)와 같다. 체 위의 이차형식의 (4)의 (ii)와 (5)의 (i)에 의해 $q_A$의 대칭 쌍선형 범함수의 $(y, x)$에서의 값은 $\sum_{j=1}^{3} y_j(Ax)_j$이다. 이것이 모든 $y$에서 $0$인 것은 정확히 $Ax = 0$일 때이므로, 비퇴화의 정의에 의해 (나)도 (가)와 같다. (라)에서 $K = k$, $\iota$를 항등함수로 두면 (다)이다. (가)이면 $A$는 가역이고, 체 위의 가역행렬의 (6)에 의해 $\iota(A)$도 가역이다. $C^\iota$의 대칭행렬은 $\iota(A)$이고 $K$의 표수도 $2$가 아니다. $2$가 가역원이면 $\iota(2)$도 가역원이기 때문이다. 따라서 (1)의 (iv)를 $K$ 위에서 쓰면 (라)를 얻는다.

$C$가 기약이 아니라 하자. 사영평면의 대수곡선의 (3)의 (ii)에 의해 $C = LL'$이고 $L$, $L'$은 직선의 식이다. [[lines-in-the-projective-plane|사영평면의 직선]]의 (2)에 의해 두 직선이 모두 지나는 점이 있고(두 직선이 같으면 그 직선의 아무 점), 점에서 곡선의 중복도의 (7)의 (ii)에 의해 이 점은 $C$의 특이점이다. 따라서 $C$에 특이점이 없으면 $C$는 기약이다. $\operatorname{rank} A = 3$이고 $C$ 위에 점이 있으면 그 점은 단순점이므로 [[parametrization-of-a-conic|기약 이차곡선의 매개화]]의 (2)에 의해 $C$를 매개화하는 $M$이 있다. 거꾸로 $M$이 $C$를 매개화하면 그 항목의 (3)의 (ii)에 의해 $C$에 특이점이 없으므로 $\operatorname{rank} A = 3$이다.

**(4)의 증명.** $\{p : Ap = 0\}$은 $1$차원이므로 (1)의 (iv)에 의해 특이점은 정확히 하나이다. (2)의 $M$을 잡아 $D = C \circ M = aX^2 + bY^2$이라 하자. 점에서 곡선의 중복도의 (3)의 (i)과 사영평면의 대수곡선의 (6)에 의해 특이점, 기약, 직선의 식의 곱이라는 것은 $M$으로 옮겨지므로, $D$에 대하여 증명하면 된다. $D$의 특이점은 $[0 : 0 : 1]$이다.

$-ab = e^2$이라 하자. $a, b \ne 0$이므로 $e \ne 0$이고
$$
\begin{aligned}
aD &= a^2X^2 - e^2Y^2 \\
&= (aX - eY)(aX + eY)
\end{aligned}
$$
이다. $2e \ne 0$이므로 두 인수는 서로 상수배가 아니고, 두 직선은 $[0 : 0 : 1]$에서 만난다. $a^{-1}$을 한 인수에 곱하면 (가)이다. $-ab$가 어떤 원소의 제곱도 아니라 하자. $ax^2 + by^2 = 0$이고 $y \ne 0$이면 $(axy^{-1})^2 = a(ax^2)y^{-2} = -ab$이므로 모순이다. 따라서 $y = 0$이고 $ax^2 = 0$에서 $x = 0$이므로 $\mathbf{Z}_{\mathbb{P}}(D) = \{[0 : 0 : 1]\}$이다. $D$가 기약이 아니면 직선 하나가 $\mathbf{Z}_{\mathbb{P}}(D)$에 포함되는데, 직선에는 점이 셋 이상 있으므로 모순이다. 따라서 (나)이다. (가)이면 기약이 아니므로 둘이 함께 성립하지는 않는다.

**(5)의 증명.** $\operatorname{rank} A = 1$이면 (2)에 의해 $C \circ M = aX^2$이고 $C = a(X \circ M^{-1})^2$이며, $X \circ M^{-1}$은 사영평면의 대수곡선의 (6)에 의해 직선의 식이다. $C$가 두 직선의 식 $L$, $L'$의 곱의 $0$이 아닌 상수배라 하자. (3)에 의해 $\operatorname{rank} A \ne 3$이다. $\operatorname{rank} A = 2$이면 (4)에 의해 $C$는 (가)의 꼴이고, 사영평면의 대수곡선의 (3)의 (ii)의 유일성에 의해 $L$과 $L'$은 서로 다른 직선의 식이다. $\operatorname{rank} A = 1$이면 같은 유일성에 의해 $L$과 $L'$은 같은 직선의 식이다. 이로써 (5)의 두 판정과 마지막 문장을 얻는다. $C = aL^2$이면 점에서 곡선의 중복도의 (7)의 (i)에 의해 직선의 모든 점이 특이점이고, 다른 점은 $C$ 위에 있지 않다.

**(6)의 증명.** (2)에서 얻은 $0$이 아닌 계수 $a$마다 [[nth-roots-of-complex-numbers|복소수의 n제곱근]]의 (3)에 의해 $z^2 = a$인 복소수 $z$가 있고 $z \ne 0$이다. 그 부정원에 $z^{-1}$배를 대입하는 대각행렬을 $M$의 오른쪽에 곱하면 계수가 $1$이 된다. (1)의 (iii)에 의해 계수(rank)가 다른 셋은 겹치지 않는다. $\operatorname{rank} A = 2$이면 $-ab$가 제곱이므로 (4)의 (가)이고 기약이 아니다. $\operatorname{rank} A = 1$일 때도 기약이 아니다. $\operatorname{rank} A = 3$이면 (3)에 의해 $C$는 기약이고, [[points-of-a-plane-curve|곡선의 점의 집합과 다항식]]의 (1)에 의해 $C$ 위에 점이 있으므로 (3)에 의해 $C$를 매개화하는 $M$이 있다.

**(7)의 증명.** (2)에서 얻은 $0$이 아닌 계수 $a$마다 그 부정원에 $\sqrt{|a|}^{\,-1}$배를 대입하면([[square-root-exists|제곱근의 존재]]) 계수는 $1$이나 $-1$이 된다. $1$의 개수를 $r$, $-1$의 개수를 $s$라 하자. $r \ge s$이면 $\varepsilon = 1$, $r < s$이면 $\varepsilon = -1$로 두고 식 전체에 $\varepsilon$을 곱하면, 계수 $1$의 개수가 $-1$의 개수 이상이 된다. $1 \le r + s \le 3$이므로 두 개수의 쌍은 $(3, 0)$, $(2, 1)$, $(2, 0)$, $(1, 1)$, $(1, 0)$ 가운데 하나이고, 부정원의 순서를 바꾸면 차례로 (ㄱ)–(ㅁ)이다.

다섯 곡선에 적힌 성질을 보이자. (ㄱ)과 (ㄷ)은 곡선의 점의 집합과 다항식의 (4)이다. (ㄴ)은 $\operatorname{rank}$가 $3$이고 $[1 : 0 : 1]$이 그 위에 있으므로, (3)에 의해 기약이고 매개화하는 행렬이 있으며, 기약 이차곡선의 매개화의 (3)의 (i)에 의해 점 전체는 유한집합이 아니다. (ㄹ)은 $(X - Y)(X + Y)$이고 두 인수는 서로 상수배가 아니다. (ㅁ)의 $X$는 직선 $x = 0$의 식이다. $D \circ M = cD'$이고 $c \ne 0$이면 사영평면의 대수곡선의 (6)에 의해 $D$와 $D'$은 기약인지, 겹친 인수를 갖는지가 같고, $M$이 정하는 [[projective-transformation|사영변환]]은 $\mathbf{Z}_{\mathbb{P}}(D')$을 $\mathbf{Z}_{\mathbb{P}}(D)$로 일대일로 옮긴다. (ㄱ), (ㄴ), (ㄷ)은 기약이고 점의 개수가 서로 다르며, (ㄹ)과 (ㅁ)은 기약이 아니고 (ㅁ)만 겹친 인수를 갖는다. 따라서 $D = D'$이다. $C \circ M = \varepsilon D$이고 $C \circ M' = \varepsilon' D'$이면 $D \circ (M^{-1}M') = \varepsilon\varepsilon' D'$이므로 $D = D'$이고, $D$는 $C$로 정해진다. 매개화하는 행렬이 있는 것은 (3)에 의해 $\operatorname{rank} A = 3$이고 $C$ 위에 점이 있을 때이므로 $D$가 (ㄴ)일 때이다.

**(8)의 증명.** (i): [[quadratic-forms-over-finite-fields|유한체 위의 이차형식]]의 (2)의 (ii)에 의해 $q_A$는 [[isotropic-quadratic-form|등방]]이다. 곧 $x \ne 0$이고 $C(x) = q_A(x) = 0$인 $x \in k^3$이 있으므로 $C$ 위에 점이 있다. (3)과 기약 이차곡선의 매개화의 (3)의 (i)을 쓴다. (ii), (iii): 사영평면의 직선의 (4)의 (iii)에 의해 직선마다 점이 $q + 1$개 있다. (4)의 (가)에서는 두 직선의 공통점이 하나이므로 $2(q + 1) - 1 = 2q + 1$개이고, (나)와 (5)의 경우는 진술에서 나온다.

**(9)의 증명.** $a, b, c$가 모두 $0$이면 $Z \mid C$가 되어 $C$가 기약이라는 것과 어긋난다. $C$ 위의 무한원점은 $as^2 + bst + ct^2 = 0$인 $[s : t : 0]$이다. $\Delta = b^2 - 4ac$라 하자. $a \ne 0$이면
$$
\begin{aligned}
&4a(as^2 + bst + ct^2) \\
&\ = (2as + bt)^2 - \Delta t^2
\end{aligned}
$$
이다. $t = 0$이면 $s = 0$이어야 하므로 $t = 1$로 두면 조건은 $(2as + b)^2 = \Delta$이고, 이것을 만족하는 실수 $s$는 $\Delta$가 음수, $0$, 양수일 때 차례로 $0$개, $1$개, $2$개이다. $a = 0$이면 조건은 $t(bs + ct) = 0$이고 $\Delta = b^2$이다. $b \ne 0$이면 $[1 : 0 : 0]$과 $[-c : b : 0]$ 둘이고, $b = 0$이면 $c \ne 0$이므로 $[1 : 0 : 0]$ 하나이다. 세 보기의 $\Delta$는 차례로 $-4$, $0$, $1$이다. 이들의 대칭행렬은 계수가 $3$이고 $[1 : 0 : 1]$, $[0 : 1 : 0]$, $[1 : 0 : 0]$이 차례로 그 위에 있으므로 (3)에 의해 매개화하는 행렬이 있다. 끝으로 $C \circ M_1 = c_1C_0$이고 $C' \circ M_2 = c_2C_0$이면 $C \circ (M_1M_2^{-1}) = c_1c_2^{-1}C'$이다.
:::

## 예시와 반례

:::example[실수 위의 XY + YZ + ZX]
$C = XY + YZ + ZX$의 대칭행렬은 대각 성분이 $0$이고 나머지 성분이 모두 $\tfrac{1}{2}$인 행렬입니다. 행이 차례로 $(1, 1, -1)$, $(1, -1, -1)$, $(0, 0, 1)$인 $M$을 넣으면
$$
C \circ M = X^2 - Y^2 - Z^2
$$
입니다. $\operatorname{rank} A = 3$이고 부호를 바꾸면 $Y^2 + Z^2 - X^2$이므로, 부정원의 순서를 바꾸어 (7)의 (ㄴ)이 됩니다. $C(X, Y, 0) = XY$이고 $b^2 - 4ac = 1$이므로 $C$는 쌍곡선입니다. 무한원점은 $[1 : 0 : 0]$과 $[0 : 1 : 0]$입니다. 좌표평면에서는 $xy + x + y = 0$, 곧 $(x + 1)(y + 1) = 1$입니다.
:::

:::example[X² + Y² 을 여러 체에서 보기]
대칭행렬의 계수는 $2$이고 $-ab = -1$입니다. $\mathbb{Z}_5$에서는 $-1 = 2^2$이므로 $X^2 + Y^2 = (X - 2Y)(X + 2Y)$이고 점은 $2 \cdot 5 + 1 = 11$개입니다. $\mathbb{Z}_3$에서는 제곱인 원소가 $0$과 $1$뿐이어서 $-1 = 2$가 제곱이 아니고, 곡선은 기약이며 점은 $[0 : 0 : 1]$ 하나입니다. 특이점은 두 체에서 모두 $[0 : 0 : 1]$ 하나입니다.
:::

:::counterexample[유리수점이 없는 X² + Y² − 3Z²]
$\operatorname{rank} A = 3$이라고 해서 $C$ 위에 점이 있는 것은 아닙니다. $\mathbb{Q}$ 위의 $C = X^2 + Y^2 - 3Z^2$ 위에 점이 있다고 합시다. 좌표에 $0$이 아닌 유리수를 곱해 $x, y, z$를 정수로 만들고, 셋을 모두 나누는 $1$보다 큰 정수가 없게 할 수 있습니다. 제곱을 $3$으로 나눈 나머지는 $0$이나 $1$이므로 $x^2 + y^2 = 3z^2$이면 $x$와 $y$는 모두 $3$의 배수입니다. 그러면 $3z^2$이 $9$의 배수이고 $z$도 $3$의 배수가 되어 모순입니다. 따라서 $C$는 (3)에 의해 기약이지만 유리수점이 없고, $\mathbb{Q}$ 위에서 $C$를 매개화하는 행렬도 없습니다. $\mathbb{R}$로 옮기면 $[\sqrt{3} : 0 : 1]$이 그 위에 있습니다.
:::

:::counterexample[표수가 2 인 체 위의 식]
$k = \mathbb{Z}_2$이면 $2a_{1,2} = 0$이므로 대칭행렬 $A$로 만든 $C_A$에는 $XY$, $XZ$, $YZ$의 항이 없습니다. 그래서 $XZ - Y^2$은 어떤 대칭행렬로도 나타나지 않습니다. 또 $X^2 + Y^2 + Z^2 = (X + Y + Z)^2$이어서, 단위행렬의 계수는 $3$인데 곡선은 겹친 직선입니다. (1)의 (i)과 (3)이 모두 깨집니다.
:::

## 확인 질문

:::check[사영변환으로 원을 쌍곡선으로 옮길 수 있다면, 둘의 모양이 다른 까닭은 무엇입니까?]
사영변환이 무한원직선을 다른 직선으로 옮길 수 있기 때문입니다. $X^2 + Y^2 - Z^2$에서 $Y$와 $Z$를 맞바꾸면 $X^2 + Z^2 - Y^2$이고, 좌표평면에서 $y^2 - x^2 = 1$입니다. 원은 직선 $y = 0$과 두 점 $[1 : 0 : 1]$, $[1 : 0 : -1]$에서 만나는데, 이 맞바꿈이 직선 $y = 0$을 무한원직선으로 옮기므로 그 두 점이 쌍곡선의 무한원점 $[1 : 1 : 0]$, $[1 : -1 : 0]$이 됩니다. 타원, 포물선, 쌍곡선의 구별은 곡선만의 성질이 아니라 곡선과 무한원직선이 놓인 관계입니다.
:::

:::check[$\operatorname{rank} A = 2$이고 기약인 이차곡선은 체를 넓혀도 기약입니까?]
그렇지 않습니다. $C \circ M = aX^2 + bY^2$이면 (4)에 의해 $C$가 기약인 것은 $-ab$가 $k$의 원소의 제곱이 아니라는 뜻입니다. $\iota(-ab)$가 제곱이 되는 체 $K$로 옮기면 $C^\iota$는 두 직선의 식의 곱입니다. $\mathbb{R}$ 위의 $X^2 + Y^2$을 $\mathbb{C}$로 옮길 때가 그렇습니다. $\operatorname{rank} A = 3$이면 (3)의 (라)에 의해 $C^\iota$에도 특이점이 없으므로 기약이라는 것이 어느 체로 옮겨도 그대로입니다.
:::
