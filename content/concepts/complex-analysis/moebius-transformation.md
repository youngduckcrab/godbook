---
title: 뫼비우스 변환
title_en: Möbius Transformation
aliases: [일차분수변환, Möbius transformation, linear fractional transformation, fractional linear transformation, 복소사영직선의 사영변환]
kind: definition
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "행렬식이 0 이 아닌 2 × 2 복소 행렬이 확장된 복소평면의 점을 옮기는 함수를 뫼비우스 변환이라 한다. 합성은 행렬의 곱이고, 같은 변환을 주는 행렬은 상수배뿐이며, 항등함수가 아니면 고정점은 하나나 둘이다. 복소평면에서는 일차식을 일차식으로 나눈 함수이고, 분모가 0 이 되는 점을 빼면 쌍정칙 함수이다."
requires: [extended-complex-plane, invertible-matrix-over-a-domain, determinant-over-a-commutative-ring, determinant-over-a-field, complex-derivative, biholomorphic-function, homeomorphism, complex-field, projective-transformation, group, special-linear-group, eigenvalue-over-a-field, upper-half-plane, moebius-action-on-upper-half-plane, nth-roots-of-complex-numbers, complex-derivative-rules, matrix-product-over-a-ring]
sources:
  - ref: lebl-guide-complex-analysis
    loc: "1.4절 Linear fractional transformations (pp.21–24), Exercise 1.4.1, 1.4.2, 1.4.7; 5.2절, Exercise 5.2.28 과 그 앞의 문단 (p.131)"
    checked: original
    note: "출처는 ad ≠ bc 인 (az + b)/(cz + d) 를 'linear fractional transformations (LFT) (sometimes called the Möbius transformations)' 라 하고, 리만 구에서 −d/c 와 ∞ 의 값을 정한다. p.23 에서 이 함수가 ℂℙ¹ 에서 행렬 M 의 곱과 같다는 것을 셈하고, 행렬이 'not uniquely' 정해진다고 적는다. 이 항목은 행렬로 정의하고 (1)에서 식을 얻는다. (2)의 역함수는 Exercise 1.4.7, 전단사와 연속은 Exercise 1.4.1 과 1.4.2 이다. (8)은 pp.21–22 의 분해와 같다. 출처는 c = 1 이거나 c = 0 이 되게 나눈 뒤 쓴다. p.24 는 이 변환들이 합성으로 군을 이루고 뫼비우스 군이라 부른다고 적는다. p.131 은 이 변환들이 리만 구의 쌍정칙 자기사상의 전부라고 적고, Exercise 5.2.28 은 리만 구에서 자신으로 가는 단사인 정칙함수가 이 꼴임을 보이게 한다."
  - ref: beck-first-course-complex-analysis
    loc: "Möbius Transformations 절, source/sec_mobius.ptx:14–31(정의), :56–69 와 :103–127(역함수와 증명), :131–141(미분계수), :158–183(분해); Infinity and the Cross Ratio 절, source/sec_riemannspere.ptx:197–215(∞ 까지 넓힌 전단사); 연습문제 source/exercises-chap3.ptx:6–26, :48–65, :117–133"
    checked: original
    note: "출처는 (az + b)/(cz + d) 꼴의 함수를 모두 'linear fractional transformation' 이라 하고 ad − bc ≠ 0 일 때만 뫼비우스 변환이라 한다. (6)의 미분계수의 식은 :131–141, 전단사는 Proposition inversemobius 에 있고 c = 0 인 경우는 연습문제 :15–26 이다. (5)에서 고정점이 많아야 둘이라는 것은 연습문제 :48–58, 합성이 행렬의 곱이라는 것은 연습문제 :117–133 이다."
  - ref: mathlib4-complex-analysis
    loc: "Mathlib/Topology/Compactification/OnePoint/ProjectiveLine.lean:103–137(GL(2, K) 의 작용과 식), :154–170(고정점의 다항식), :172–193(parabolicFixedPoint 와 그 고정점이 하나뿐이라는 것)"
    checked: original
    note: "(1)의 세 경우는 smul_some_eq_ite 와 smul_infty_eq_ite 에, 부호를 바꾼 행렬이 같은 함수를 준다는 것은 neg_smul 에 해당한다. (5)의 증명에 나오는 이차식의 영점이 고정점이라는 것은 fixpointPolynomial_aeval_eq_zero_iff 에 있다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
확장된 복소평면 $\mathbb{P}^1(\mathbb{C})$와 거리 $d_{\mathbb{P}}$, 함수 $\jmath(z) = [z : 1]$, 무한원점 $[1 : 0]$, 기호 $\det(v, w)$는 [[extended-complex-plane|확장된 복소평면]]의 것이다. 군 $GL_2(\mathbb{C})$는 [[invertible-matrix-over-a-domain|정역 위의 가역행렬과 GLₙ]]의 것이고 행렬식은 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 것이다. [[determinant-over-a-field|체 위의 행렬식의 유일성, 곱, 가역성]]의 (4)에 의해, 복소수를 성분으로 하는 행렬
$$
N = \begin{pmatrix} a & b \\ c & d \end{pmatrix}
$$
이 $GL_2(\mathbb{C})$에 속하는 것은 정확히 $\det N = ad - bc \ne 0$일 때이다. 정칙함수와 도함수는 [[complex-derivative|복소 미분]], 쌍정칙 함수는 [[biholomorphic-function|쌍정칙 함수]], 위상동형사상은 [[homeomorphism|위상동형사상]]의 것이다. 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]]의 것이다.

**뫼비우스 변환.** $N \in GL_2(\mathbb{C})$이고 $P = [v] \in \mathbb{P}^1(\mathbb{C})$일 때 $NP = [Nv]$로 쓴다. 이것은 [[projective-transformation|사영변환]]의 (7)에서 $k = \mathbb{C}$로 둔 것이고 대표 $v$와 무관하다. $P$에서의 값이 $NP$인 함수 $\mathbb{P}^1(\mathbb{C}) \to \mathbb{P}^1(\mathbb{C})$를 **$N$이 정하는 뫼비우스 변환**(Möbius transformation)이라 하고, 어떤 $N \in GL_2(\mathbb{C})$가 정하는 함수를 **뫼비우스 변환**이라 한다.

다음이 성립한다. 아래에서 $N$, $N'$은 $GL_2(\mathbb{C})$의 원소이고 $N$의 성분은 위와 같다. $z$는 복소수이다.

1. (좌표식)
   - (i) $cz + d \ne 0$이면 $N\jmath(z) = \jmath\Bigl(\dfrac{az + b}{cz + d}\Bigr)$이다.
   - (ii) $cz + d = 0$이면 $N\jmath(z) = [1 : 0]$이다. 이런 $z$는 $c \ne 0$일 때 $-d/c$ 하나이고 $c = 0$일 때는 없다.
   - (iii) $N[1 : 0] = [a : c]$이다. $c \ne 0$이면 이것은 $\jmath(a/c)$이고 $c = 0$이면 $[1 : 0]$이다.
2. (합성과 역) $N(N'P) = (NN')P$이고 $I_2P = P$이다. $N$이 정하는 변환은 전단사이며, 그 역함수는 $N^{-1}$이 정하는 변환이고 행렬 $\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$가 정하는 변환과도 같다. 따라서 뫼비우스 변환 전체는 합성으로 [[group|군]]이다.
3. (같은 변환을 주는 행렬) $N$과 $N'$이 같은 변환을 정하는 것은 정확히 $N' = \lambda N$인 복소수 $\lambda \ne 0$이 있을 때이다. 세 점 $P = [1 : 0]$, $[0 : 1]$, $[1 : 1]$에서 $NP = N'P$이기만 해도 그런 $\lambda$가 있다.
4. (행렬식이 $1$인 행렬) $N$이 정하는 변환을 정하고 행렬식이 $1$인 행렬은 정확히 두 개이고, 하나는 다른 하나의 $-1$배이다. 곧 모든 뫼비우스 변환은 [[special-linear-group|특수선형군]] $SL_2(\mathbb{C})$의 원소로 나타낼 수 있고, 그 원소는 부호를 빼고 하나로 정해진다.
5. (고정점) $NP = P$인 점 $P$를 **고정점**이라 한다. $P = [v]$가 고정점인 것은 정확히 $v$가 $N$의 [[eigenvalue-over-a-field|고유벡터]]일 때이다. $N$이 정하는 변환이 항등함수가 아니면 고정점은 정확히 한 개이거나 정확히 두 개이다. 정확히 한 개인 것은 $(a - d)^2 + 4bc = 0$일 때이다.
6. (정칙성) $U = \{z \in \mathbb{C} : cz + d \ne 0\}$으로 두고, $z \in U$에서의 값이 $f(z) = (az + b)/(cz + d)$인 함수 $f$를 생각하자(두 이름은 이 항목 안에서만 쓴다). $f$는 단사인 정칙함수이고
   $$
   f'(z) = \frac{ad - bc}{(cz + d)^2}
   $$
   이다. $c \ne 0$이면 $f$는 $\mathbb{C} - \{-d/c\}$에서 $\mathbb{C} - \{a/c\}$로의 쌍정칙 함수를 주고, $c = 0$이면 $f(z) = (a/d)z + b/d$는 $\mathbb{C}$에서 $\mathbb{C}$로의 쌍정칙 함수이다. $G \subseteq U$이 $\mathbb{C}$의 열린집합이면 $f$는 $G$에서 $f(G)$로의 쌍정칙 함수를 준다.
7. (거리와 위상)
   - (i) $v$, $w \in \mathbb{C}^2$이면 $\det(Nv, Nw) = \det N \cdot \det(v, w)$이다.
   - (ii) 실수 $L$이 있어 $\mathbb{P}^1(\mathbb{C})$의 모든 점 $P$, $Q$에서 $d_{\mathbb{P}}(NP, NQ) \le L\, d_{\mathbb{P}}(P, Q)$이다. 따라서 뫼비우스 변환은 위상동형사상이다.
8. (세 가지 변환의 합성) $\beta$가 복소수이고 $\alpha$가 $0$이 아닌 복소수일 때
   $$
   \begin{aligned}
   T_\beta &= \begin{pmatrix} 1 & \beta \\ 0 & 1 \end{pmatrix}, \\
   D_\alpha &= \begin{pmatrix} \alpha & 0 \\ 0 & 1 \end{pmatrix}, \\
   R &= \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}
   \end{aligned}
   $$
   로 두자(이 이름들은 이 항목 안에서만 쓴다). 이 행렬들이 정하는 변환은 $\jmath(z)$를 각각 $\jmath(z + \beta)$, $\jmath(\alpha z)$, 그리고 $z \ne 0$이면 $\jmath(1/z)$로 보낸다. $c = 0$이면 $N = d\, T_{b/d} D_{a/d}$이고, $c \ne 0$이면 $\alpha = -(ad - bc)/c^2$으로 두어
   $$
   N = c\, T_{a/c} D_{\alpha} R\, T_{d/c}
   $$
   이다. 따라서 모든 뫼비우스 변환은 평행이동, $0$이 아닌 복소수를 곱하는 것, 역수를 취하는 것에 해당하는 변환의 합성이다.
9. (상반평면 위의 작용과의 일치) $\gamma \in SL_2(\mathbb{Z})$이고 $N$이 $\gamma$의 성분을 복소수로 옮긴 행렬이며 $z$가 [[upper-half-plane|상반평면]] $\mathfrak{H}$의 점이면, $N\jmath(z) = \jmath(\gamma \cdot z)$이다. 오른쪽의 $\gamma \cdot z$는 [[moebius-action-on-upper-half-plane|상반평면 위의 SL₂(ℤ) 의 작용]]의 것이다.
:::

:::english
The extended complex plane $\mathbb{P}^1(\mathbb{C})$ with its metric $d_{\mathbb{P}}$, the function $\jmath(z) = [z : 1]$, the point at infinity $[1 : 0]$ and the notation $\det(v, w)$ are those of the entry on the extended complex plane. The group $GL_2(\mathbb{C})$ is that of the entry on invertible matrices over an integral domain, and determinants are those of the entry on determinants over a commutative ring. By (4) of the entry on determinants over a field, a matrix
$$
N = \begin{pmatrix} a & b \\ c & d \end{pmatrix}
$$
with complex entries belongs to $GL_2(\mathbb{C})$ exactly when $\det N = ad - bc \ne 0$. Holomorphic functions and derivatives, biholomorphic functions and homeomorphisms are those of their entries. The operations of the field $\mathbb{C}$ and the convention of writing real numbers in place of complex numbers are those of the entry on the field of complex numbers.

**Möbius transformation.** For $N \in GL_2(\mathbb{C})$ and $P = [v] \in \mathbb{P}^1(\mathbb{C})$ we write $NP = [Nv]$. This is (7) of the entry on projective transformations with $k = \mathbb{C}$, and it does not depend on the representative $v$. The function $\mathbb{P}^1(\mathbb{C}) \to \mathbb{P}^1(\mathbb{C})$ whose value at $P$ is $NP$ is called the **Möbius transformation determined by $N$**, and a function determined by some $N \in GL_2(\mathbb{C})$ is called a **Möbius transformation**.

The following hold. Below, $N$, $N'$ are elements of $GL_2(\mathbb{C})$ and the entries of $N$ are as above. $z$ is a complex number.

1. (Coordinate formula)
   - (i) If $cz + d \ne 0$, then $N\jmath(z) = \jmath\Bigl(\dfrac{az + b}{cz + d}\Bigr)$.
   - (ii) If $cz + d = 0$, then $N\jmath(z) = [1 : 0]$. If $c \ne 0$ there is exactly one such $z$, namely $-d/c$; if $c = 0$ there is none.
   - (iii) $N[1 : 0] = [a : c]$. This is $\jmath(a/c)$ if $c \ne 0$, and $[1 : 0]$ if $c = 0$.
2. (Composition and inverse) $N(N'P) = (NN')P$ and $I_2P = P$. The transformation determined by $N$ is bijective; its inverse function is the transformation determined by $N^{-1}$, which is also the one determined by the matrix $\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$. Hence the Möbius transformations form a group under composition.
3. (Matrices giving the same transformation) $N$ and $N'$ determine the same transformation exactly when $N' = \lambda N$ for some complex number $\lambda \ne 0$. Such a $\lambda$ exists as soon as $NP = N'P$ at the three points $P = [1 : 0]$, $[0 : 1]$, $[1 : 1]$.
4. (Matrices of determinant $1$) There are exactly two matrices of determinant $1$ that determine the transformation determined by $N$, and one is $-1$ times the other. That is, every Möbius transformation can be represented by an element of the special linear group $SL_2(\mathbb{C})$, and this element is unique up to sign.
5. (Fixed points) A point $P$ with $NP = P$ is called a **fixed point**. $P = [v]$ is a fixed point exactly when $v$ is an eigenvector of $N$. If the transformation determined by $N$ is not the identity function, then it has exactly one or exactly two fixed points. It has exactly one when $(a - d)^2 + 4bc = 0$.
6. (Holomorphy) Put $U = \{z \in \mathbb{C} : cz + d \ne 0\}$ and consider the function $f$ whose value at $z \in U$ is $f(z) = (az + b)/(cz + d)$ (both names are used only in this entry). $f$ is an injective holomorphic function and
   $$
   f'(z) = \frac{ad - bc}{(cz + d)^2}.
   $$
   If $c \ne 0$, $f$ gives a biholomorphic function from $\mathbb{C} - \{-d/c\}$ to $\mathbb{C} - \{a/c\}$; if $c = 0$, $f(z) = (a/d)z + b/d$ is a biholomorphic function from $\mathbb{C}$ to $\mathbb{C}$. If $G \subseteq U$ is an open set of $\mathbb{C}$, then $f$ gives a biholomorphic function from $G$ to $f(G)$.
7. (Metric and topology)
   - (i) For $v, w \in \mathbb{C}^2$ we have $\det(Nv, Nw) = \det N \cdot \det(v, w)$.
   - (ii) There is a real number $L$ such that $d_{\mathbb{P}}(NP, NQ) \le L\, d_{\mathbb{P}}(P, Q)$ for all points $P$, $Q$ of $\mathbb{P}^1(\mathbb{C})$. Hence a Möbius transformation is a homeomorphism.
8. (Composition of three kinds of transformations) For a complex number $\beta$ and a nonzero complex number $\alpha$ put
   $$
   \begin{aligned}
   T_\beta &= \begin{pmatrix} 1 & \beta \\ 0 & 1 \end{pmatrix}, \\
   D_\alpha &= \begin{pmatrix} \alpha & 0 \\ 0 & 1 \end{pmatrix}, \\
   R &= \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}
   \end{aligned}
   $$
   (these names are used only in this entry). The transformations determined by these matrices send $\jmath(z)$ to $\jmath(z + \beta)$, to $\jmath(\alpha z)$ and, if $z \ne 0$, to $\jmath(1/z)$ respectively. If $c = 0$, then $N = d\, T_{b/d} D_{a/d}$; if $c \ne 0$, then with $\alpha = -(ad - bc)/c^2$ we have
   $$
   N = c\, T_{a/c} D_{\alpha} R\, T_{d/c}.
   $$
   Hence every Möbius transformation is a composition of transformations corresponding to translations, multiplications by nonzero complex numbers and taking reciprocals.
9. (Agreement with the action on the upper half-plane) If $\gamma \in SL_2(\mathbb{Z})$, $N$ is the matrix obtained by transferring the entries of $\gamma$ to complex numbers, and $z$ is a point of the upper half-plane $\mathfrak{H}$, then $N\jmath(z) = \jmath(\gamma \cdot z)$. Here $\gamma \cdot z$ on the right is that of the entry on the action of $SL_2(\mathbb{Z})$ on the upper half-plane.
:::

## 직관

$(az + b)/(cz + d)$라는 식만 보면 분모가 $0$이 되는 점을 늘 따로 챙겨야 하고, 두 식을 합성하는 셈도 번거롭습니다. 비 $[z : 1]$로 올라가면 이 함수는 벡터에 행렬을 곱하는 것이고, 예외가 사라집니다. 분모가 $0$이 되는 점은 둘째 좌표가 $0$이 되는 점일 뿐이고, 합성은 행렬의 곱입니다.

비에서는 벡터의 상수배가 보이지 않으므로 행렬의 상수배도 보이지 않습니다. (3)은 보이지 않는 것이 그것뿐이라는 말입니다. 성분 넷에서 상수배 하나를 빼면 셋이 남고, 실제로 $[1 : 0]$, $[0 : 1]$, $[1 : 1]$ 세 점에서의 값이 변환을 정합니다.

(8)은 변환을 조각으로 봅니다. 평행이동은 평면을 밀고, 복소수를 곱하는 것은 돌리면서 크기를 바꿉니다. 무한원점을 움직이는 것은 역수를 취하는 변환뿐입니다. (8)의 식에서 역수는 $c \ne 0$일 때 한 번 쓰이고 $c = 0$일 때는 쓰이지 않습니다.

$ad - bc \ne 0$이라는 조건은 두 벡터 $(a, b)$와 $(c, d)$가 서로 상수배가 아니라는 말입니다. 하나가 다른 하나의 상수배이면 식의 값은 $z$와 무관한 상수이거나, 분모가 늘 $0$이어서 아예 정해지지 않습니다.

## 증명

:::idea
$\mathbb{P}^1(\mathbb{C})$에서의 말은 모두 $2 \times 2$ 행렬의 셈으로 바꾼다. 고정점은 $\det(v, Nv) = 0$이라는 이차식의 근이고, 거리는 $\det(Nv, Nw) = \det N \cdot \det(v, w)$로 어림한다.
:::

:::hint
(3)에서는 $N^{-1}N'$이 세 점을 고정한다는 것을 쓴다. $(1, 0)$과 $(0, 1)$을 각각 자기의 상수배로 보내면 대각행렬이고, $(1, 1)$도 자기의 상수배로 보내면 두 대각성분이 같다.
:::

:::proof
**(1)** $N(z, 1) = (az + b, cz + d)$이다. 이 벡터는 $0$이 아니다. $cz + d \ne 0$이면 둘째 좌표로 나누어 (i)을 얻고, $cz + d = 0$이면 첫째 좌표가 $0$이 아니므로 (ii)의 첫 문장을 얻는다. $c = 0$이면 $ad \ne 0$에서 $d \ne 0$이므로 $cz + d = 0$인 $z$가 없다. $N(1, 0) = (a, c)$이므로 (iii)이 성립한다. $c = 0$이면 $a \ne 0$이다.

**(2)** 첫 두 등식과 전단사는 사영변환의 (7)이다. $\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}N = (ad - bc)I_2$이므로 이 행렬은 $(ad - bc)N^{-1}$이고, $N^{-1}$과 상수배만 다르므로 같은 변환을 정한다. 합성과 역함수가 다시 뫼비우스 변환이고 항등함수는 $I_2$가 정하므로, 합성의 결합법칙에 의해 군이다.

**(3)** $N' = \lambda N$이면 $N'v = \lambda(Nv)$이므로 같은 변환이다. 거꾸로 세 점에서 값이 같다고 하고 $M = N^{-1}N'$이라 하자. (2)에 의해 $M$이 정하는 변환은 세 점을 고정하므로, $0$이 아닌 복소수 $\lambda_1$, $\lambda_2$, $\lambda$가 있어 $M(1, 0) = (\lambda_1, 0)$, $M(0, 1) = (0, \lambda_2)$, $M(1, 1) = (\lambda, \lambda)$이다. 앞의 둘을 더하면 $(\lambda_1, \lambda_2) = (\lambda, \lambda)$이다. 따라서 $M = \lambda I_2$이고 $N' = NM = \lambda N$이다.

**(4)** (3)에 의해 같은 변환을 정하는 행렬은 $\lambda N$($\lambda \ne 0$) 꼴이고 그 행렬식은 $\lambda^2(ad - bc)$이다. [[nth-roots-of-complex-numbers|복소수의 n제곱근]]의 (3)에 의해 $\lambda_0^2 = (ad - bc)^{-1}$인 복소수 $\lambda_0$이 있고, $\lambda^2 = \lambda_0^2$인 것은 정확히 $\lambda = \lambda_0$이거나 $\lambda = -\lambda_0$일 때이다. $\lambda_0 \ne 0$이므로 두 수는 서로 다르다.

**(5)** $[Nv] = [v]$인 것은 정확히 $Nv = \lambda v$인 복소수 $\lambda \ne 0$이 있을 때이다. $N$이 가역이므로 $v \ne 0$이면 $Nv \ne 0$이고, 고유벡터의 고윳값은 $0$일 수 없다. 따라서 $[v]$가 고정점인 것은 정확히 $v$가 $N$의 고유벡터일 때이다.

변환이 항등함수가 아니라 하고 $D = (a - d)^2 + 4bc$로 두자($D$는 이 증명 안의 이름이다). $c \ne 0$이면 (1)의 (iii)에 의해 $[1 : 0]$은 고정점이 아니고, $cz + d = 0$인 $z$에서 $\jmath(z)$도 고정점이 아니다. $cz + d \ne 0$일 때 $\jmath(z)$가 고정점인 것은 정확히
$$
cz^2 + (d - a)z - b = 0
$$
일 때이다. $cz + d = 0$이면 왼쪽은 $z(cz + d) - (az + b) = -(az + b)$이고 이것은 $0$이 아니므로, 고정점은 이 이차방정식의 근 $z$에서의 $\jmath(z)$ 전체이다. $4c$를 곱하면 방정식은 $(2cz + d - a)^2 = D$가 된다. $D \ne 0$이면 $e^2 = D$인 $e \ne 0$이 있어 근이 정확히 두 개이고, $D = 0$이면 정확히 한 개이다.

$c = 0$이면 $[1 : 0]$은 고정점이고, $d \ne 0$이므로 $\jmath(z)$가 고정점인 것은 정확히 $(a - d)z = -b$일 때이다. $a \ne d$이면 이런 $z$가 하나이므로 고정점은 두 개이고 $D = (a - d)^2 \ne 0$이다. $a = d$이면 $D = 0$이고, $b = 0$이면 $N = aI_2$가 항등함수를 정하므로 $b \ne 0$이다. 이때 그런 $z$는 없고 고정점은 $[1 : 0]$ 하나이다.

**(6)** $U$는 $c = 0$이면 $\mathbb{C}$이고 $c \ne 0$이면 $\mathbb{C} - \{-d/c\}$이므로 열린집합이다. [[complex-derivative-rules|복소 미분의 법칙]]의 (3)의 (iv)에 의해 $f$는 정칙함수이고, 미분계수는
$$
\begin{aligned}
&\frac{a(cz + d) - (az + b)c}{(cz + d)^2} \\
&\quad = \frac{ad - bc}{(cz + d)^2}
\end{aligned}
$$
이다. (1)의 (i)에 의해 $\jmath(f(z)) = N\jmath(z)$이고 $\jmath$와 $N$이 정하는 변환이 단사이므로 $f$는 단사이다. $c \ne 0$이면 (1)에 의해 $N$은 $\jmath(-d/c)$를 $[1 : 0]$으로, $[1 : 0]$을 $\jmath(a/c)$로 보내는 전단사이므로, 남은 점 전체 $\{\jmath(z) : z \ne -d/c\}$를 $\{\jmath(w) : w \ne a/c\}$로 보낸다. 따라서 $f$의 상은 $\mathbb{C} - \{a/c\}$이다. $c = 0$이면 $N$은 $[1 : 0]$을 고정하는 전단사이므로 $f$의 상은 $\mathbb{C}$이다. 이제 쌍정칙 함수의 (4)를 $f$와, $f$를 $G$로 제한한 것에 쓴다.

**(7)** (i) 열이 $Nv$, $Nw$인 행렬은 $N$에 열이 $v$, $w$인 행렬을 곱한 것이므로([[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (1)) 체 위의 행렬식의 유일성, 곱, 가역성의 (3)에서 나온다. (ii) $v \in \mathbb{C}^2$이면 $|v_1|$, $|v_2| \le \lVert v \rVert$이므로 $Nv$의 두 좌표의 절댓값은 각각 $(|a| + |b|)\lVert v \rVert$, $(|c| + |d|)\lVert v \rVert$ 이하이다. 따라서 $\kappa(N) = |a| + |b| + |c| + |d|$로 두면 $\lVert Nv \rVert \le \kappa(N)\lVert v \rVert$이다. 이것을 $N^{-1}$과 $Nv$에 쓰면 $\lVert v \rVert \le \kappa(N^{-1})\lVert Nv \rVert$이다. $P = [v]$, $Q = [w]$이면 (i)에 의해
$$
\begin{aligned}
&d_{\mathbb{P}}(NP, NQ) \\
&\quad = \frac{|\det N|\,|\det(v, w)|}{\lVert Nv \rVert\, \lVert Nw \rVert} \\
&\quad \le |\det N|\,\kappa(N^{-1})^2\, d_{\mathbb{P}}(P, Q)
\end{aligned}
$$
이다. 그러므로 뫼비우스 변환은 연속이고, 역함수도 뫼비우스 변환이므로 연속이다.

**(8)** 세 변환이 $\jmath(z)$를 어디로 보내는지는 (1)이다. $c = 0$이면
$$
T_{b/d}D_{a/d} = \begin{pmatrix} a/d & b/d \\ 0 & 1 \end{pmatrix}
$$
이다. $c \ne 0$이면
$$
\begin{aligned}
D_{\alpha}R\,T_{d/c} &= \begin{pmatrix} 0 & \alpha \\ 1 & d/c \end{pmatrix}, \\
T_{a/c}D_{\alpha}R\,T_{d/c} &= \begin{pmatrix} a/c & \alpha + ad/c^2 \\ 1 & d/c \end{pmatrix}
\end{aligned}
$$
이고 $\alpha + ad/c^2 = b/c$이다. 여기에 $c$를 곱한 것이 $N$이다. (2)와 (3)에 의해 합성에 관한 문장이 따른다.

**(9)** $\gamma$의 아랫줄을 $(c, d)$라 하면 상반평면 위의 작용의 (1)에 의해 $cz + d \ne 0$이고 $\gamma \cdot z = (az + b)/(cz + d)$이다. (1)의 (i)을 쓴다.
:::

## 예시와 반례

:::example[네 번 합성하면 제자리로 오는 변환]
행렬
$$
N = \begin{pmatrix} 1 & -1 \\ 1 & 1 \end{pmatrix}
$$
이 정하는 변환은 $z \ne -1$에서 $\jmath(z)$를 $\jmath((z - 1)/(z + 1))$로 보냅니다. $\jmath(-1)$은 $[1 : 0]$으로, $[1 : 0]$은 $\jmath(1)$로 갑니다. $N^2 = \begin{pmatrix} 0 & -2 \\ 2 & 0 \end{pmatrix}$이므로 두 번 합성하면 $z \ne 0$에서 $\jmath(z)$가 $\jmath(-1/z)$로 가고, $N^4 = -4I_2$이므로 네 번 합성하면 항등함수입니다. $(a - d)^2 + 4bc = -4 \ne 0$이므로 고정점은 둘이고, $z^2 + 1 = 0$에서 $\jmath(i)$와 $\jmath(-i)$입니다.
:::

:::example[고정점이 하나인 변환]
평행이동에 해당하는 $T_1$은 $\jmath(z)$를 $\jmath(z + 1)$로 보냅니다. $z + 1 = z$인 복소수는 없고 고정점은 $[1 : 0]$ 하나입니다. $c \ne 0$인 예로 $N = \begin{pmatrix} 3 & -1 \\ 1 & 1 \end{pmatrix}$이 있습니다. $(3 - 1)^2 - 4 = 0$이고, $z^2 - 2z + 1 = 0$에서 고정점은 $\jmath(1)$ 하나입니다.
:::

:::counterexample[행렬식이 0 인 식]
$(z + 2)/(2z + 4)$는 $a = 1$, $b = 2$, $c = 2$, $d = 4$인 식이고 $ad - bc = 0$입니다. $z \ne -2$에서 값은 늘 $1/2$이므로 단사가 아닙니다. 행렬 $\begin{pmatrix} 1 & 2 \\ 2 & 4 \end{pmatrix}$는 $(-2, 1)$을 $0$으로 보내므로 $\jmath(-2)$의 값을 정할 수도 없습니다. 그래서 정의에서 $GL_2(\mathbb{C})$의 행렬만 씁니다.
:::

:::counterexample[켤레를 취하는 변환]
$[v_1 : v_2]$를 $[\overline{v_1} : \overline{v_2}]$로 보내는 함수는 $\mathbb{P}^1(\mathbb{C})$에서 자기 자신으로 가는 위상동형사상이지만 뫼비우스 변환이 아닙니다. 세 점 $[1 : 0]$, $\jmath(0)$, $\jmath(1)$을 고정하므로, 뫼비우스 변환이라면 (3)에 의해 항등함수여야 합니다. 그런데 $\jmath(i)$는 $\jmath(-i)$로 갑니다.
:::

:::remark[이름과 다른 정의]
책에서는 식 $(az + b)/(cz + d)$로 정한 함수를 뫼비우스 변환이나 일차분수변환이라 부르기도 합니다. 여기서 뫼비우스 변환은 $\mathbb{P}^1(\mathbb{C})$ 전체에서 정한 함수이고, (6)의 $f$는 그것을 복소수로 읽은 것입니다. 정수론의 뫼비우스 함수 $\mu$와는 이름만 같습니다.
:::

## 확인 질문

:::check[역수에 해당하는 변환을 행렬식이 1 인 행렬로 나타내면?]
$R = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$의 행렬식은 $-1$입니다. $\lambda R$의 행렬식은 $-\lambda^2$이므로 $\lambda^2 = -1$, 곧 $\lambda = i$이거나 $\lambda = -i$입니다. $\begin{pmatrix} 0 & i \\ i & 0 \end{pmatrix}$와 그 $-1$배가 답입니다.
:::

:::check[$\jmath(\mathbb{C})$를 $\jmath(\mathbb{C})$로 보내는 뫼비우스 변환은 어떤 것입니까?]
$\jmath(\mathbb{C})$는 $[1 : 0]$만 뺀 집합이고 변환은 전단사이므로, 이 조건은 $[1 : 0]$이 고정점이라는 것과 같습니다. (1)의 (iii)에 의해 정확히 $c = 0$일 때이고, 이때 (6)의 $f$는 일차함수 $(a/d)z + b/d$입니다.
:::
