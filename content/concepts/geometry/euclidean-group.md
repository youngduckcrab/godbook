---
title: 유클리드 군
title_en: Euclidean Group
aliases: [강체 운동의 군, 직교행렬 부분을 주는 준동형, 원점 옮기기, Euclidean group, group of rigid motions, special Euclidean group]
kind: definition
field: geometry
msc: ["51N20", "20H15"]
level: undergrad
summary: "ℝⁿ 의 강체 운동 전체는 합성으로 군이 되고, 이것을 유클리드 군 E(n)이라 한다. 강체 운동 x → Ax + b 를 (A, b)로 적으면 곱은 (A, b)(B, c) = (AB, Ac + b)이다. 직교행렬 부분을 주는 함수는 O(n) 위로의 준동형이고 핵은 평행이동 전체이다. E(n)은 평행이동 전체와 원점을 고정하는 강체 운동 전체의 내부 반직곱이다. 켤레와 거듭제곱, 교환자의 식도 여기에 모아 둔다."
requires: [real-function-space, matrix, matrix-vector-product, matrix-product-properties, determinant, determinant-of-product, orthogonal-matrix, standard-inner-product, rigid-motion-of-rn, vector-space, function-composition, inverse-function, group, power-in-a-group, subgroup, group-homomorphism, homomorphism-kernel-and-image, group-isomorphism, normal-subgroup, lagrange-theorem, first-isomorphism-theorem, internal-semidirect-product, rotation-group]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "12 Matrix Groups and Symmetry, 12.1 Matrix Groups, p.147; 12.4 Exercises 6, p.155; 15(c), p.156"
    checked: original
    note: "출처는 A ∈ O(n) 과 x ∈ ℝⁿ 의 짝 (A, x) 전체에 곱 (A, x)(B, y) = (AB, Ay + x)를 주어 E(n)을 정하고, 항등원 (I, 0)과 역원의 식을 적은 뒤 군임을 확인하는 것을 연습문제 6 으로 남긴다. 여기서는 강체 운동의 합성으로 정하고 (1)에서 같은 식을 얻는다. 연습문제 15(c)는 E(2)가 O(2)와 평행이동 전체의 반직곱임을 보이라는 문제이고 (5)의 n = 2 인 경우이다. 출처의 정의는 정규부분군을 앞에 적는데 이 문제는 O(2)를 앞에 적는다. 정규부분군인 것은 (2)에 의해 평행이동 쪽이다."
  - ref: judson-abstract-algebra
    loc: "12 Matrix Groups and Symmetry, 12.2 Symmetry, The Wallpaper Groups, p.152"
    checked: original
    note: "평행이동 (I, x)를 (A, a)로 켤레한 것이 (I, Ax)라는 계산이 공간군의 점군을 설명하는 곳에 있다. (3)의 식이다."
  - ref: martelli-geometric-topology
    loc: "2.1.2 Isometries of the hyperboloid, Proposition 2.1.5, p.47; 4.4.2 Isometries of Euclidean space, Proposition 4.4.5, Exercise 4.4.6, p.130; 4.4.3 Discrete groups, p.130, Theorem 4.4.8 의 증명, p.131"
    checked: original
    note: "Proposition 2.1.5 는 ℝⁿ 의 등거리변환이 A ∈ O(n) 인 Ax + b 꼴이라는 것이고, 4.4.2 는 그렇게 쓰는 길이 하나뿐이라고 적는다. Proposition 4.4.5 에 역원의 식이, Exercise 4.4.6 에 두 등거리변환의 교환자의 식이 있다. 두 직교행렬 부분이 교환되면 그 식은 (8)이 되고, 교환되는 경우의 식은 p.131 에 따로 적혀 있다. 한쪽이 평행이동인 경우도 Exercise 4.4.6 에 있으며, 평행이동과 교환되는 때를 묻는 확인 질문과 같은 계산이다. 4.4.3 은 직교행렬 부분을 주는 준동형의 핵이 평행이동 전체라는 (2)를 완전열로 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]]을 준다. 강체 운동, 고유 강체 운동, 직교행렬 부분은 [[rigid-motion-of-rn|ℝⁿ 의 강체 운동]]의 것이고, $\operatorname{O}(n)$과 $\operatorname{SO}(n)$은 [[rotation-group|직교군과 회전군]]의 것이다. $I$는 단위행렬 $I_n$이고 $0$은 $\mathbb{R}^n$의 영벡터이기도 하다. $\mathbb{R}^n$은 덧셈으로 아벨군이다([[vector-space|벡터공간]]).

**짝으로 적기.** $A \in \operatorname{O}(n)$이고 $b \in \mathbb{R}^n$일 때, $x$에서의 값이 $Ax + b$인 강체 운동을
$$
(A, b)
$$
로 쓴다. $\mathbb{R}^n$의 강체 운동은 모두 이 꼴이고, $(A, b) = (B, c)$인 것은 정확히 $A = B$이고 $b = c$일 때이다. $(I, b)$ 꼴의 강체 운동을 $b$만큼의 **평행이동**(translation)이라 한다.

**유클리드 군.** $\mathbb{R}^n$의 강체 운동 전체의 집합을 $\operatorname{E}(n)$으로 쓴다. 아래 (1)에 의해 $\operatorname{E}(n)$은 합성을 곱으로 하는 군이고, 이것을 **유클리드 군**(Euclidean group)이라 한다. $f$, $g \in \operatorname{E}(n)$의 곱 $fg$는 $g$를 먼저 하는 합성 $f \circ g$이다. $f = (A, b)$의 직교행렬 부분을
$$
\operatorname{lin}(f) = A
$$
로 쓴다. $\operatorname{E}^{+}(n)$은 고유 강체 운동 전체의 집합이다.

다음이 성립한다. $A$, $B \in \operatorname{O}(n)$이고 $a$, $b$, $x \in \mathbb{R}^n$이다.

1. (**군**) $\operatorname{E}(n)$은 합성으로 군이다. 모든 $c \in \mathbb{R}^n$에서
   $$
   \begin{aligned}
   (A, b)(B, c) &= (AB,\ Ac + b), \\
   (A, b)^{-1} &= (A^{-1},\ -A^{-1}b)
   \end{aligned}
   $$
   이고 항등원은 $(I, 0)$이다.
2. (**직교행렬 부분과 평행이동**) 함수 $\operatorname{lin} : \operatorname{E}(n) \to \operatorname{O}(n)$은 전사인 [[group-homomorphism|준동형]]이고, 그 [[homomorphism-kernel-and-image|핵]]은 평행이동 전체의 집합이다. 따라서 평행이동 전체는 $\operatorname{E}(n)$의 [[normal-subgroup|정규부분군]]이다. $b$에서의 값이 $(I, b)$인 함수는 덧셈군 $\mathbb{R}^n$에서 이 부분군으로의 [[group-isomorphism|동형사상]]이다.
3. (**평행이동의 켤레**)
   $$
   (A, a)(I, x)(A, a)^{-1} = (I, Ax)
   $$
   이다.
4. (**켤레**) $S \in \operatorname{O}(n)$이고 $s \in \mathbb{R}^n$이면
   $$
   \begin{aligned}
   &(S, s)(A, b)(S, s)^{-1} \\
   &= (SAS^{-1},\ Sb + s - SAS^{-1}s)
   \end{aligned}
   $$
   이다. 특히
   $$
   \begin{aligned}
   &(I, s)(A, b)(I, s)^{-1} \\
   &\quad = (A,\ b + s - As)
   \end{aligned}
   $$
   이다. 뒤의 식을 원점을 옮기는 켤레라 부른다.
5. (**내부 반직곱**) $H = \{(A, 0) : A \in \operatorname{O}(n)\}$은 $0$을 고정하는 강체 운동 전체의 집합이고 $\operatorname{E}(n)$의 부분군이며, $A$에서의 값이 $(A, 0)$인 함수는 $\operatorname{O}(n)$에서 $H$로의 동형사상이다. $\operatorname{E}(n)$은 평행이동 전체의 부분군과 $H$의 [[internal-semidirect-product|내부 반직곱]]이고, $(A, b) = (I, b)(A, 0)$이다.
6. (**고유 강체 운동의 부분군**) $\operatorname{E}^{+}(n)$은 $\operatorname{E}(n)$의 정규부분군이고 그 [[lagrange-theorem|지표]]는 $2$이다. 평행이동은 모두 $\operatorname{E}^{+}(n)$의 원소이다.
7. (**거듭제곱**) $k$가 자연수이면
   $$
   \begin{aligned}
   &(A, b)^k \\
   &= (A^k,\ b + Ab + \cdots + A^{k-1}b)
   \end{aligned}
   $$
   이다. 특히 $(A, b)^2 = (A^2, b + Ab)$이고 $(I, b)^k = (I, kb)$이다. $b \ne 0$이면 $(I, b)$의 위수는 무한하다.
8. (**교환자**) $AB = BA$이면
   $$
   \begin{aligned}
   &(A, a)(B, b)(A, a)^{-1}(B, b)^{-1} \\
   &\quad = (I,\ (I - B)a - (I - A)b)
   \end{aligned}
   $$
   이다. 곧 이 교환자는 평행이동이다.
9. ($n = 1$) $\operatorname{E}(1)$의 원소는 $c \in \mathbb{R}^1$마다 하나씩 있는 평행이동 $x + c$와, $c$마다 하나씩 있는 $-x + c$이다.
:::

:::english
Let $n$ be a positive integer and give $\mathbb{R}^n$ the standard inner product. Rigid motions, proper rigid motions and the orthogonal part are as in "Rigid Motions of ℝⁿ", and $\operatorname{O}(n)$, $\operatorname{SO}(n)$ are as in "Orthogonal and Rotation Groups". $I$ is the identity matrix $I_n$, and $0$ also denotes the zero vector of $\mathbb{R}^n$. Under addition $\mathbb{R}^n$ is an abelian group.

**Notation by pairs.** For $A \in \operatorname{O}(n)$ and $b \in \mathbb{R}^n$, write $(A, b)$ for the rigid motion whose value at $x$ is $Ax + b$. Every rigid motion of $\mathbb{R}^n$ has this form, and $(A, b) = (B, c)$ exactly when $A = B$ and $b = c$. A rigid motion of the form $(I, b)$ is called the **translation** by $b$.

**The Euclidean group.** Write $\operatorname{E}(n)$ for the set of all rigid motions of $\mathbb{R}^n$. By (1) below it is a group with composition as product, called the **Euclidean group**. The product $fg$ of $f, g \in \operatorname{E}(n)$ is $f \circ g$, in which $g$ is applied first. For $f = (A, b)$ write $\operatorname{lin}(f) = A$ for its orthogonal part. $\operatorname{E}^{+}(n)$ is the set of all proper rigid motions.

The following hold for $A, B \in \operatorname{O}(n)$ and $a, b, x \in \mathbb{R}^n$.

1. (**Group**) $\operatorname{E}(n)$ is a group under composition. For every $c \in \mathbb{R}^n$
   $$
   \begin{aligned}
   (A, b)(B, c) &= (AB,\ Ac + b), \\
   (A, b)^{-1} &= (A^{-1},\ -A^{-1}b),
   \end{aligned}
   $$
   and the identity element is $(I, 0)$.
2. (**Orthogonal part and translations**) The function $\operatorname{lin} : \operatorname{E}(n) \to \operatorname{O}(n)$ is a surjective homomorphism whose kernel is the set of all translations. Hence the translations form a normal subgroup of $\operatorname{E}(n)$. The function with value $(I, b)$ at $b$ is an isomorphism from the additive group $\mathbb{R}^n$ onto this subgroup.
3. (**Conjugates of translations**)
   $$
   (A, a)(I, x)(A, a)^{-1} = (I, Ax).
   $$
4. (**Conjugates**) If $S \in \operatorname{O}(n)$ and $s \in \mathbb{R}^n$, then
   $$
   \begin{aligned}
   &(S, s)(A, b)(S, s)^{-1} \\
   &= (SAS^{-1},\ Sb + s - SAS^{-1}s).
   \end{aligned}
   $$
   In particular
   $$
   \begin{aligned}
   &(I, s)(A, b)(I, s)^{-1} \\
   &\quad = (A,\ b + s - As).
   \end{aligned}
   $$
   The latter is called conjugation that moves the origin.
5. (**Internal semidirect product**) $H = \{(A, 0) : A \in \operatorname{O}(n)\}$ is the set of all rigid motions fixing $0$ and is a subgroup of $\operatorname{E}(n)$, and the function with value $(A, 0)$ at $A$ is an isomorphism from $\operatorname{O}(n)$ onto $H$. $\operatorname{E}(n)$ is the internal semidirect product of the subgroup of all translations and $H$, and $(A, b) = (I, b)(A, 0)$.
6. (**The subgroup of proper rigid motions**) $\operatorname{E}^{+}(n)$ is a normal subgroup of $\operatorname{E}(n)$ of index $2$. All translations belong to $\operatorname{E}^{+}(n)$.
7. (**Powers**) If $k$ is a positive integer, then
   $$
   \begin{aligned}
   &(A, b)^k \\
   &= (A^k,\ b + Ab + \cdots + A^{k-1}b).
   \end{aligned}
   $$
   In particular $(A, b)^2 = (A^2, b + Ab)$ and $(I, b)^k = (I, kb)$. If $b \ne 0$, then $(I, b)$ has infinite order.
8. (**Commutators**) If $AB = BA$, then
   $$
   \begin{aligned}
   &(A, a)(B, b)(A, a)^{-1}(B, b)^{-1} \\
   &\quad = (I,\ (I - B)a - (I - A)b).
   \end{aligned}
   $$
   That is, this commutator is a translation.
9. ($n = 1$) The elements of $\operatorname{E}(1)$ are the translations $x + c$, one for each $c \in \mathbb{R}^1$, and the functions $-x + c$, one for each $c$.
:::

## 직관

강체 운동은 두 가지 일로 이루어집니다. 원점을 붙잡고 돌리거나 뒤집는 일이 $A$이고, 그 다음에 미는 일이 $b$입니다. $(A, b)$라는 짝은 이 두 일을 한꺼번에 적은 것입니다. 두 강체 운동을 이어서 하면 돌리는 일끼리는 그냥 곱해집니다. 그러나 미는 일은 그냥 더해지지 않습니다. 먼저 $c$만큼 민 다음 $A$로 돌리면, 이미 민 벡터도 함께 돌아가서 $Ac$가 됩니다. 곱의 식에 $c$가 아니라 $Ac$가 나오는 까닭이고, $\operatorname{E}(n)$이 직곱이 아니라 반직곱이 되는 까닭입니다.

(3)은 좌표를 바꾸어 본 평행이동은 여전히 평행이동이고, 벡터만 $A$로 돌아간다는 말입니다. 무늬의 대칭에 평행이동 하나와 회전 하나가 함께 있으면, 그 평행이동을 돌린 것도 무늬의 대칭이라는 결론이 여기서 나옵니다.

(4)의 뒤의 식은 원점을 다른 곳으로 옮겨 같은 운동을 다시 적는 식입니다. 직교행렬 부분 $A$는 그대로이고 미는 벡터만 $s - As$만큼 바뀝니다. 그래서 원점을 잘 잡으면 $b$를 간단하게 만들 수 있습니다. 얼마나 간단해지는지는 $s - As$ 꼴의 벡터가 얼마나 많은지에 달려 있습니다.

## 증명

:::idea
모두 함수의 값을 적어 보면 되는 계산이다. 준동형 $\operatorname{lin}$을 먼저 얻으면 정규부분군과 지표는 핵과 제1 동형 정리에서 나온다.
:::

:::hint[(4)]
(1)의 두 식만으로 $(S, s)(A, b)$를 먼저 계산하고 $(S^{-1}, -S^{-1}s)$를 오른쪽에 곱해 보라.
:::

:::hint[(8)]
$(B, b)(A, a)$의 역원을 한 번에 구하라. $(A, a)(B, b)$와 직교행렬 부분이 같으므로 두 운동은 평행이동만큼 다르다.
:::

:::proof
$\mathbb{R}^n$의 강체 운동이 $(A, b)$ 꼴이라는 것은 정의이고, 짝이 하나로 정해진다는 것은 [[rigid-motion-of-rn|ℝⁿ 의 강체 운동]]의 (1)이다. $AB$와 $A^{-1}$이 다시 $\operatorname{O}(n)$의 원소라는 것은 [[orthogonal-matrix|직교행렬]]의 (4)이다.

**1의 증명.** 강체 운동의 합성, 역함수, 항등함수는 강체 운동이고([[rigid-motion-of-rn|ℝⁿ 의 강체 운동]]의 (4)) 함수의 합성은 결합법칙을 만족하므로([[function-composition|함수의 합성]]) $\operatorname{E}(n)$은 군이고 항등원은 항등함수 $(I, 0)$, 역원은 역함수이다. 모든 $x$에서
$$
A(Bx + c) + b = (AB)x + (Ac + b)
$$
이므로 곱의 식이 나온다. 이 식으로 $(A, b)(A^{-1}, -A^{-1}b) = (I, -b + b) = (I, 0)$이므로 역원의 식도 나온다.

**2의 증명.** 곱의 식에서 $\operatorname{lin}(fg) = \operatorname{lin}(f)\operatorname{lin}(g)$이므로 $\operatorname{lin}$은 준동형이고, $\operatorname{lin}((A, 0)) = A$이므로 전사이다. $\operatorname{lin}((A, b)) = I$인 것은 정확히 $A = I$일 때이므로 핵은 평행이동 전체이고, 핵은 정규부분군이다([[normal-subgroup|정규부분군]]의 (4)). $(I, b)(I, c) = (I, c + b) = (I, b + c)$이므로 $b$에서의 값이 $(I, b)$인 함수는 준동형이고, 짝이 하나로 정해지므로 단사이며, 평행이동 전체 위로 전사이다.

**4의 증명.** $(S, s)(A, b) = (SA, Sb + s)$이고 $(S, s)^{-1} = (S^{-1}, -S^{-1}s)$이므로
$$
\begin{aligned}
&(SA,\ Sb + s)(S^{-1},\ -S^{-1}s) \\
&\quad = (SAS^{-1},\ -SAS^{-1}s + Sb + s)
\end{aligned}
$$
이다. $S = I$로 두면 뒤의 식이다.

**3의 증명.** (4)에서 $(S, s)$ 자리에 $(A, a)$를, $(A, b)$ 자리에 $(I, x)$를 두면 $(I, Ax + a - a) = (I, Ax)$이다.

**5의 증명.** $(A, b)$에서 $0$의 상은 $b$이므로 $0$을 고정하는 강체 운동은 정확히 $(A, 0)$ 꼴이다. $(A, 0)(B, 0) = (AB, 0)$이므로 $A$에서의 값이 $(A, 0)$인 함수는 준동형이고 단사이며, 그 상이 $H$이다. 따라서 $H$는 부분군이고($\operatorname{O}(n)$의 상, [[homomorphism-kernel-and-image|준동형의 핵과 상]]의 (4)) 이 함수는 $\operatorname{O}(n)$에서 $H$로의 동형사상이다. 평행이동 전체를 $N$이라 하자. $N \cap H$의 원소는 $(I, 0)$뿐이고, (1)에 의해 $(I, b)(A, 0) = (A, b)$이므로 $NH = \operatorname{E}(n)$이다. $N$은 (2)에 의해 정규부분군이므로 $\operatorname{E}(n)$은 $N$과 $H$의 내부 반직곱이다.

**6의 증명.** $f \in \operatorname{E}(n)$이 고유 강체 운동인 것은 정확히 $\operatorname{lin}(f) \in \operatorname{SO}(n)$일 때이다. $\operatorname{SO}(n)$은 $\operatorname{O}(n)$의 지표가 $2$인 정규부분군이다([[rotation-group|직교군과 회전군]]의 (2)). $f$에서의 값이 잉여류 $\operatorname{lin}(f)\operatorname{SO}(n)$인 함수 $\operatorname{E}(n) \to \operatorname{O}(n)/\operatorname{SO}(n)$은 두 전사 준동형의 합성이므로 전사 준동형이고, 그 핵은 $\operatorname{E}^{+}(n)$이다. 따라서 $\operatorname{E}^{+}(n)$은 정규부분군이고, 제1 동형 정리에 의해 $\operatorname{E}(n)/\operatorname{E}^{+}(n)$의 원소는 $2$개이다([[first-isomorphism-theorem|제1 동형 정리]]의 (3)). $\det I = 1$이므로 평행이동은 고유 강체 운동이다.

**7의 증명.** $k$에 관한 귀납법을 쓴다. $k = 1$이면 분명하다. $k$에서 성립하면
$$
\begin{aligned}
&(A, b)(A, b)^k \\
&= (A^{k+1},\ A(b + \cdots + A^{k-1}b) + b) \\
&= (A^{k+1},\ b + Ab + \cdots + A^k b)
\end{aligned}
$$
이고 왼쪽은 $(A, b)^{k+1}$이다([[power-in-a-group|군의 거듭제곱]]의 (2)). $A = I$이면 벡터 부분은 $kb$이고, $b \ne 0$이면 모든 자연수 $k$에서 $kb \ne 0$이므로 $(I, b)^k \ne (I, 0)$이다.

**8의 증명.** $(A, a)(B, b) = (AB, Ab + a)$이고 $(B, b)(A, a) = (BA, Ba + b)$이다. 교환자는 앞의 것에 뒤의 것의 역원을 곱한 것이다. $C = AB = BA$로 두면
$$
\begin{aligned}
&(C,\ Ab + a)(C^{-1},\ -C^{-1}(Ba + b)) \\
&\quad = (I,\ -(Ba + b) + Ab + a) \\
&\quad = (I,\ (I - B)a - (I - A)b)
\end{aligned}
$$
이다.

**9의 증명.** [[rigid-motion-of-rn|ℝⁿ 의 강체 운동]]의 (5)의 (iii)이다. 서로 다른 짝은 서로 다른 강체 운동이다.
:::

## 예시와 반례

:::example[다른 점을 중심으로 한 직각 회전]
평면에서 $J = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$이고 $s = (1, 2)$라 합시다. $(J, 0)$은 원점을 중심으로 90도 돌리는 운동입니다. 원점을 $s$로 옮기는 켤레를 하면 (4)에 의해 $(I, s)(J, 0)(I, s)^{-1} = (J, s - Js)$이고, $Js = (-2, 1)$이므로 $s - Js = (3, 1)$입니다. 실제로 $(J, (3, 1))$은 $(1, 2)$를 $(-2, 1) + (3, 1) = (1, 2)$로 보내 $s$를 고정합니다. 점 $s$를 중심으로 하는 90도 회전입니다.
:::

:::example[두 회전의 교환자]
위의 $f = (J, 0)$과 $g = (J, (3, 1))$은 직교행렬 부분이 같고 중심이 다른 두 회전입니다. (8)에서 $a = 0$, $b = (3, 1)$로 두면 $fgf^{-1}g^{-1} = (I, -(I - J)b)$이고, $Jb = (-1, 3)$이므로 벡터는 $-(4, -2) = (-4, 2)$입니다. 중심이 다른 두 회전만으로 만든 군에도 평행이동이 들어 있습니다.
:::

:::counterexample[차례를 바꾼 곱]
$\operatorname{E}(1)$에서 $f = (-1, 0)$은 $x$를 $-x$로, $g = (1, 1)$은 $x$를 $x + 1$로 보냅니다. $fg$는 $x$를 $-x - 1$로, $gf$는 $x$를 $-x + 1$로 보내므로 $fg \ne gf$입니다. $\operatorname{E}(n)$은 $n = 1$일 때부터 아벨군이 아닙니다. 그러나 평행이동끼리는 (2)에 의해 서로 교환됩니다.
:::

:::counterexample[0 을 고정하는 운동의 부분군]
$0$을 고정하는 운동 전체 $H$는 정규부분군이 아닙니다. $s \ne 0$이면 (4)에 의해 $(I, s)(-I, 0)(I, s)^{-1} = (-I, 2s)$이고 이것은 $0$을 $2s$로 보냅니다. 그래서 $\operatorname{E}(n)$은 평행이동 전체와 $H$의 내부 직곱이 아닙니다.
:::

## 확인 질문

:::check[$(A, b)$와 $(I, c)$가 교환되는 것은 언제인가?]
$(A, b)(I, c) = (A, Ac + b)$이고 $(I, c)(A, b) = (A, b + c)$이므로, 정확히 $Ac = c$일 때입니다. (3)에서 $(A, b)(I, c)(A, b)^{-1} = (I, Ac)$인 것과 같은 말입니다.
:::

:::check[평행이동을 어떤 강체 운동으로 켤레해도 평행이동의 길이는 그대로인가?]
그렇습니다. (3)에 의해 벡터 $x$가 $Ax$로 바뀌는데, $A$가 직교행렬이므로 $\lVert Ax \rVert = \lVert x \rVert$입니다.
:::
