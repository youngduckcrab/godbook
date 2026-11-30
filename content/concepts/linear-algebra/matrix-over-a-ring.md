---
title: 환 위의 행렬
title_en: Matrix over a Ring
aliases: [R 위의 행렬, 가환환 위의 행렬, 복소 행렬, 실행렬, 성분마다 옮긴 행렬, matrix over a commutative ring, complex matrix]
kind: definition
field: linear-algebra
msc: ["15B33"]
level: undergrad
summary: 단위원을 갖는 가환환 R 의 원소의 길이 n 인 열 전체 Rⁿ 과, 성분이 R 의 원소인 m × n 행렬 전체를 정의한다. 성분마다의 덧셈과 스칼라배, 열과 행, 단위행렬, 크기의 유일성, 함수로 성분마다 옮긴 행렬을 다루고, 실수의 경우 선형대수 강의의 행렬과 같다는 것과 실행렬을 복소 행렬로 옮기는 ι(A), 켤레 행렬을 보인다.
requires: [set, cartesian-product, function, function-composition, inverse-function, injective-surjective-bijective, finite-set, recursion-theorem, prime-number, well-ordering-principle, group, number-groups, group-homomorphism, ring, ring-basic-properties, ring-examples, field, ring-homomorphism, integers-modulo-n, finite-sums-in-a-ring, vector-space-over-a-field, basis-over-a-field, real-function-space, standard-basis, matrix, diagonalizable, eigenvalues-of-triangular-matrix, complex-number, complex-field, complex-conjugate]
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "1장 1.1절 Examples 의 Cⁿ 과 M_{m×n} 의 예, p.3; 1.2절 Matrix notation, p.4; 1장 1절 체에 관한 문단, p.2; 1장 6.1절 Identity transformation and identity matrix, p.24; 3장 5.2절 Some applications of the cofactor formula for the inverse 의 Example (Inverse of a polynomial matrix), p.94; 4장 1.4절, p.102; 4장 2절 연습문제 2.2, p.114; 5장 1.2절 Inner product and norm in Cⁿ, p.118; 5장 8절 Complexification and decomplexification, p.155; 6장 5절 Structure of orthogonal matrices 의 Theorem 5.1 의 증명, p.188"
    checked: original
    note: "출처는 Cⁿ 을 성분이 복소수인 크기 n 의 열 전체로, M_{m×n} 을 성분마다의 덧셈과 스칼라배를 갖는 공간으로 두고, 성분을 실수로만 허락하면 실벡터공간, 복소수로 허락하면 복소벡터공간이 된다고 적는다(p.3). 같은 곳에서 실수와 복소수의 경우를 구별해 써야 하지만 대부분 차이가 없어 구별하지 않는다고 적는다. 이 항목은 성분의 집합을 단위원을 갖는 가환환 R 로 두고 M_{m×n}(R) 처럼 R 를 기호에 넣는다. 출처는 p.2 에서 스칼라가 임의의 체의 원소인 벡터공간도 생각할 수 있고 책의 많은 구성(특히 1–3장의 모든 것)이 일반 체에서도 되지만 이 책은 실수와 복소수의 경우만 다룬다고 적는다. 성분이 다항식인 행렬은 출처가 3장 5.2절의 예(p.94)에서 '다항식 행렬(polynomial matrix)'이라 부르며 쓴다. 이 항목이 성분을 체가 아닌 가환환에 두는 것은 그런 행렬을 같은 정의로 다루기 위해서이다. 출처는 행렬을 m 개의 행과 n 개의 열을 가진 직사각형 배열이라 하고 첫째 첨자를 행 번호, 둘째 첨자를 열 번호로 쓴다(p.4). 이 항목은 행렬을 함수로 정의하고 배열은 그 표기로 둔다(선형대수 강의의 matrix 항목과 같은 방식). 단위행렬은 출처 6.1절(p.24)의 I_n 과 같다. 출처는 4장 연습문제 2.2(p.114)에서 열 v 의 켤레 v̄ 를 성분마다 켤레를 취한 열로 정하고, 5장 1.2절(p.118)에서 A* 를 전치한 뒤 성분마다 켤레를 취한 것으로 정하며 Cⁿ 의 원소를 성분이 x_k + iy_k 인 열로 적는다. 5장 8절(p.155)은 Cⁿ 의 좌표의 실수부로 이루어진 열과 허수부로 이루어진 열을 쓰고, 6장 5절 Theorem 5.1 의 증명(p.188)은 열 u 를 Re u = (u + ū)/2, Im u = (u − ū)/(2i) 로 나누어 u = x + iy 로 쓴다. (8)의 켤레 열, 켤레 행렬, Re z, Im z 와 (8)의 (iii)의 분해가 이것들과 같다. 출처는 ℝ ⊂ ℂ 이므로 실행렬을 Cⁿ 위의 사상으로 볼 수 있다고 적는다(4장 1.4절, p.102). 이 항목은 ℝ ⊆ ℂ 로 보지 않고 실행렬을 ι(A) 로 옮긴다. 반례 '영인자가 있는 환 위의 행렬의 스칼라배' 는 출처가 p.2 에서 스칼라가 체이면 0 이 아닌 스칼라로 언제나 나눌 수 있어 유리수 위의 벡터공간은 생각할 수 있지만 정수 위에서는 생각할 수 없다고 적는 것과 같은 까닭(0 이 아닌 스칼라로 나눌 수 없다)을 행렬로 보인 것이다."
  - ref: hefferon-linear-algebra
    loc: "5장 Similarity, I Complex Vector Spaces, I.2 Complex Representations, src/jc/jc1.tex:335–377"
    checked: original
    note: "출처는 복소수를 스칼라로 쓸 때도 실벡터공간에서 쓴 연산이 그대로 옮겨진다고 적고(jc1.tex:336–339), 복소 행렬의 곱을 예로 계산한 뒤, 앞 장에서 옮길 수 있는 것은 모두 그대로 옮긴다고 하며 Cⁿ 의 표준기저를 1+0i 와 0+0i 로 이루어진 열로 적는다(jc1.tex:366–377). 이 항목의 (1)의 e_k 를 R = ℂ 에 쓴 것이 그 표준기저와 같다. 출처는 그 표준기저의 성분을 1+0i, 0+0i 로 적는다. 이 항목은 실행렬을 복소 행렬로 옮길 때 ι 를 밝혀 ι(A) 로 쓴다."
status: reviewed
review_note: "2026-11-29 자기 검토와 지휘자 확인(출처 주장 표본 대조, n·m 경계, C-선형이 아닌 켤레 예). 독립 검토 없음"
added: 2026-11-29
---

:::statement
$R$가 [[ring|환]]의 뜻에서 **단위원을 갖는 가환환**이라 하자(따라서 $R$는 영환이 아니고 $0 \ne 1$이다). $R$의 $0$, $1$, 합 $a + b$, 곱 $ab$, 덧셈의 역원 $-a$, $a - b$는 [[ring|환]]의 표기이다. 아래에서 $m$, $n$, $p$, $q$는 자연수이고, $\{1, \dots, n\}$은 [[finite-set|유한집합]]의 것이다. 값으로 정한 함수는 [[recursion-theorem|재귀 정리]]의 (1)의 것이고, 정의역이 같은 두 함수는 모든 점에서 값이 같을 때 같다([[function|함수]]).

**$R$의 원소의 열.** $R^n$은 $\{1, \dots, n\}$에서 $R$로의 함수 전체의 집합이다. $x \in R^n$이면 $x(k)$를 $x_k$로 써서 $x = (x_1, \dots, x_n)$으로 나타낸다. $x, y \in R^n$과 $c \in R$에 대하여 $x + y$는 모든 $k$에서 값이 $x_k + y_k$인 함수, $cx$는 모든 $k$에서 값이 $c x_k$인 함수이다. $k \in \{1, \dots, n\}$에 대하여 $e_k \in R^n$은 $k$에서의 값이 $1$이고 나머지 값이 $0$인 함수이다. $R$의 원소 $c$를 곱하는 $cx$를 **스칼라배**라 하고, 이때 $c$를 **스칼라**라 한다.

**행렬.** $A$가 **$R$ 위의 $m \times n$ 행렬**(matrix over $R$)인 것은 정확히 $A$가 [[cartesian-product|곱집합]] $\{1, \dots, m\} \times \{1, \dots, n\}$에서 $R$로의 함수일 때이다. $R$ 위의 $m \times n$ 행렬 전체의 집합을 $M_{m \times n}(R)$로 쓰고, 정사각행렬 전체의 집합은 $M_{n \times n}(R)$로 쓴다. $A$의 $(j, k)$에서의 값을 $A_{j,k}$로 쓰고 $A$의 **$(j, k)$ 성분**이라 하며, $j$를 행 번호, $k$를 열 번호라 한다. 대문자 한 글자로 이름 붙인 행렬의 성분은 같은 글자의 소문자로도 쓰고($a_{j,k}$, $b_{j,k}$), 식으로 나타낸 행렬의 성분은 $(A + B)_{j,k}$처럼 괄호를 쳐 쓴다. $A$를 $j$번째 줄의 $k$번째 자리에 $a_{j,k}$를 적은 직사각형 배열로 나타낸다. $k \in \{1, \dots, n\}$이면 $j$에서의 값이 $a_{j,k}$인 $R^m$의 원소 $\mathbf{a}_k = (a_{1,k}, \dots, a_{m,k})$를 $A$의 **$k$번째 열**, $j \in \{1, \dots, m\}$이면 $k$에서의 값이 $a_{j,k}$인 $R^n$의 원소 $(a_{j,1}, \dots, a_{j,n})$을 $A$의 **$j$번째 행**이라 한다. $A, B \in M_{m \times n}(R)$와 $c \in R$에 대하여 $A + B$는 모든 $(j, k)$에서 값이 $a_{j,k} + b_{j,k}$인 행렬, $cA$는 값이 $c a_{j,k}$인 행렬이다. 모든 성분이 $0$인 행렬을 **영행렬**이라 하고 $O$로 쓰며(크기는 그 자리에 맞는 것), $-A$는 $(j, k)$ 성분이 $-a_{j,k}$인 행렬이다.

다음이 성립한다. 아래에서 $x, y \in R^n$, $A, B \in M_{m \times n}(R)$, $c, d \in R$이다.

1. ($R^n$)
   - (i) $R^n$은 이 덧셈으로 [[group|아벨군]]이고, 항등원은 모든 값이 $0$인 함수 $(0, \dots, 0)$, $x$의 역원은 $(-x_1, \dots, -x_n)$이다. $R^n$에는 [[number-groups|수로 이루어진 군]]의 덧셈 표기를 쓰고 항등원을 $0$으로 쓴다. $x = y$인 것은 정확히 모든 $k$에서 $x_k = y_k$일 때이다.
   - (ii) $c(dx) = (cd)x$, $(c + d)x = cx + dx$, $c(x + y) = cx + cy$, $1x = x$이다.
   - (iii) (성분) $k \in \{1, \dots, n\}$이고, $s - 1 \le t$인 정수 $s$, $t$와 $s \le i \le t$인 번호 $i$마다 $y_i \in R^n$이 정해져 있으면 $\bigl(\sum_{i=s}^{t} y_i\bigr)_k = \sum_{i=s}^{t} (y_i)_k$이다. 왼쪽의 합은 덧셈군 $R^n$에서의, 오른쪽의 합은 $R$에서의 [[finite-sums-in-a-ring|환의 유한 합]]이다. 또 $(cx)_k = c x_k$이다.
   - (iv) $x = \sum_{k=1}^{n} x_k e_k$이다.
   - (v) $R$가 [[field|체]] $F$이면 $R^n$과 그 두 연산은 [[vector-space-over-a-field|체 위의 벡터공간]]의 (3)의 $F^n$과 그 두 연산과 같고, $e_k$는 [[basis-over-a-field|체 위의 기저와 좌표]]의 (4)의 표준기저의 $e_k$와 같다. 특히 $R^n$은 $F$ 위의 벡터공간이다. $R = \mathbb{R}$이면 $R^n$과 그 두 연산은 [[real-function-space|실숫값 함수의 공간과 ℝⁿ]]의 $\mathbb{R}^n$과 그 두 연산과 같고, $e_k$는 [[standard-basis|표준기저]]의 $e_k$이다.
2. ($M_{m \times n}(R)$의 연산과 같음)
   - (i) $M_{m \times n}(R)$는 이 덧셈으로 아벨군이고, 항등원은 영행렬 $O$, $A$의 역원은 $-A$이다. $c(dA) = (cd)A$, $(c + d)A = cA + dA$, $c(A + B) = cA + cB$, $1A = A$이다. 따라서 $R$가 체 $F$이면 $M_{m \times n}(F)$는 이 두 연산으로 $F$ 위의 벡터공간이다.
   - (ii) $A = B$인 것은 정확히 모든 $(j, k)$에서 $a_{j,k} = b_{j,k}$일 때이고, 정확히 모든 $k$에서 $\mathbf{a}_k = \mathbf{b}_k$일 때이며, 정확히 모든 $j$에서 $A$의 $j$번째 행과 $B$의 $j$번째 행이 같을 때이다.
3. (열과 행으로 정하기) $v_1, \dots, v_n$이 $R^m$의 원소의 길이 $n$인 열이면, 모든 $k$에서 $k$번째 열이 $v_k$인 $M_{m \times n}(R)$의 원소가 정확히 하나 있고 그 $(j, k)$ 성분은 $(v_k)_j$이다. $w_1, \dots, w_m$이 $R^n$의 원소의 길이 $m$인 열이면, 모든 $j$에서 $j$번째 행이 $w_j$인 $M_{m \times n}(R)$의 원소가 정확히 하나 있고 그 $(j, k)$ 성분은 $(w_j)_k$이다. $A + B$의 $k$번째 열은 $\mathbf{a}_k + \mathbf{b}_k$, $cA$의 $k$번째 열은 $c\mathbf{a}_k$이고, 행에 대해서도 같다.
4. (단위행렬) $(j, k)$ 성분이 $j = k$일 때 $1$이고 $j \ne k$일 때 $0$인 $M_{n \times n}(R)$의 원소가 정확히 하나 있다. 이것을 **단위행렬**이라 하고 $I_n$으로 쓴다. 정사각행렬의 $(j, j)$ 성분을 **대각성분**이라 한다. $I_n$의 $k$번째 열과 $k$번째 행은 모두 $e_k$이다. $D \in M_{n \times n}(R)$가 **대각행렬**인 것은 정확히 $j \ne k$인 모든 $j$, $k$에서 $d_{j,k} = 0$일 때이다. $R$의 원소의 길이 $n$인 열 $d_1, \dots, d_n$에 대하여 $(k, k)$ 성분이 $d_k$인 대각행렬은 정확히 하나 있고, 이것을 $\operatorname{diag}(d_1, \dots, d_n)$으로 쓴다. 그 $k$번째 열은 $d_k e_k$이다. $A \in M_{n \times n}(R)$가 **위삼각행렬**인 것은 정확히 $j > k$인 모든 $j$, $k$에서 $a_{j,k} = 0$일 때이고, **아래삼각행렬**인 것은 정확히 $j < k$인 모든 $j$, $k$에서 $a_{j,k} = 0$일 때이다.
5. (크기) $A$가 $R$ 위의 $m \times n$ 행렬이면서 $p \times q$ 행렬이면 $m = p$이고 $n = q$이다. 따라서 행렬마다 행의 개수 $m$과 열의 개수 $n$이 하나로 정해진다.
6. (성분마다 옮긴 행렬) $S$가 단위원을 갖는 가환환이고 $\varphi : R \to S$가 함수라 하자. $x \in R^n$에 대하여 $\varphi(x)$는 모든 $k$에서 값이 $\varphi(x_k)$인 $S^n$의 원소이고, $A \in M_{m \times n}(R)$에 대하여 $\varphi(A)$는 모든 $(j, k)$에서 값이 $\varphi(a_{j,k})$인 $M_{m \times n}(S)$의 원소이다. 이것을 $A$를 **성분마다 $\varphi$로 옮긴 행렬**이라 한다. 기호 $\varphi(x)$, $\varphi(A)$는 $R^n$의 원소와 행렬에만 이 뜻으로 쓴다. $\varphi(A)$의 $k$번째 열은 $\varphi(\mathbf{a}_k)$이고 $j$번째 행은 $A$의 $j$번째 행을 옮긴 것이다.
   - (i) $T$가 단위원을 갖는 가환환이고 $\psi : S \to T$가 함수이면 $(\psi \circ \varphi)(A) = \psi(\varphi(A))$이고 $(\psi \circ \varphi)(x) = \psi(\varphi(x))$이다. 항등함수 $i_R$에 대하여 $i_R(A) = A$이고 $i_R(x) = x$이다.
   - (ii) $\varphi$가 [[ring-homomorphism|환 준동형]]이면 $\varphi(A + B) = \varphi(A) + \varphi(B)$, $\varphi(cA) = \varphi(c)\varphi(A)$, $\varphi(-A) = -\varphi(A)$, $\varphi(O) = O$이고, $\varphi(x + y) = \varphi(x) + \varphi(y)$, $\varphi(cx) = \varphi(c)\varphi(x)$, $\varphi(0) = 0$이다.
   - (iii) $\varphi$가 환 준동형이고 $\varphi(1) = 1$이면 $\varphi(I_n) = I_n$이고 모든 $k$에서 $\varphi(e_k) = e_k$이다.
   - (iv) $\varphi$가 단사이면 $\varphi(A) = \varphi(B)$일 때 $A = B$이고, $\varphi(x) = \varphi(y)$일 때 $x = y$이다.
7. (실수의 경우) $R = \mathbb{R}$([[ring-examples|환의 예]]의 (2))이면 $M_{m \times n}(\mathbb{R})$는 [[matrix|행렬]]의 $M_{m \times n}$과 같은 집합이고, 성분, 열, 행, 덧셈, 스칼라배, 영행렬, $-A$, 단위행렬 $I_n$이 그 항목의 것과 같으며, 대각행렬, $\operatorname{diag}(d_1, \dots, d_n)$, 위삼각행렬, 아래삼각행렬은 [[diagonalizable|대각화 가능]]과 [[eigenvalues-of-triangular-matrix|삼각행렬의 고윳값]]의 것과 같다. 특히 $M_{n \times n}(\mathbb{R})$는 환의 예의 (5)의 환 $M_n(\mathbb{R})$의 집합이고, 그 환의 덧셈은 이 항목의 덧셈이다.
8. (실행렬과 복소 행렬) $\mathbb{C}$는 체이다([[complex-field]]의 (1)). $M_{m \times n}(\mathbb{C})$의 원소를 **복소 행렬**, $M_{m \times n}(\mathbb{R})$의 원소를 **실행렬**이라 한다. $\iota : \mathbb{R} \to \mathbb{C}$는 [[complex-field]]의 (2)의 함수이다. 실행렬 $A$와 $x \in \mathbb{R}^n$에 대하여 (6)의 $\iota(A) \in M_{m \times n}(\mathbb{C})$, $\iota(x) \in \mathbb{C}^n$을 **복소수로 옮긴** 행렬과 열이라 한다. 복소 행렬 $M$과 $z \in \mathbb{C}^n$을 [[complex-conjugate|켤레를 취하는 함수]]로 성분마다 옮긴 것을 $\overline{M}$, $\overline{z}$로 쓰고 **켤레 행렬**, 켤레 열이라 한다. 함수 $\operatorname{Re}, \operatorname{Im} : \mathbb{C} \to \mathbb{R}$로 성분마다 옮긴 실행렬을 $\operatorname{Re} M$, $\operatorname{Im} M$으로 쓰고 $M$의 **실수부**와 **허수부**라 하며, $\operatorname{Re} z$, $\operatorname{Im} z \in \mathbb{R}^n$도 같다.
   - (i) $\iota$와 켤레를 취하는 함수는 둘 다 단사인 환 준동형이고 $1$을 $1$로 보낸다. 따라서 (6)의 (ii)–(iv)를 $\iota(A)$와 $\overline{M}$에 쓸 수 있다. 예컨대 $\iota(I_n) = I_n$, $\overline{I_n} = I_n$, $\overline{cM} = \overline{c}\,\overline{M}$이다.
   - (ii) $\overline{\overline{M}} = M$이고 $\overline{\overline{z}} = z$이다.
   - (iii) $M = \iota(\operatorname{Re} M) + i\,\iota(\operatorname{Im} M)$이고 $z = \iota(\operatorname{Re} z) + i\,\iota(\operatorname{Im} z)$이다. 여기서 $i$는 허수단위이고 $i\,\iota(\operatorname{Im} M)$은 스칼라배이다. 또 실행렬 $A$, $B$에 대하여 $\operatorname{Re}(\iota(A) + i\,\iota(B)) = A$이고 $\operatorname{Im}(\iota(A) + i\,\iota(B)) = B$이며, 특히 $\operatorname{Re} \iota(A) = A$이고 $\operatorname{Im} \iota(A) = O$이다. $\mathbb{R}^n$의 원소에 대해서도 같다.
   - (iv) 복소 행렬 $M$이 어떤 실행렬 $A$에 대하여 $M = \iota(A)$인 것은 정확히 $\overline{M} = M$일 때이고, 그때 $A$는 하나뿐이며 $A = \operatorname{Re} M$이다. $\mathbb{C}^n$의 원소 $z$에 대해서도 같다. 특히 모든 실행렬 $A$에서 $\overline{\iota(A)} = \iota(A)$이다.

$m = 0$이나 $n = 0$인 행렬은 이 항목에서 다루지 않는다.
:::

:::english
Let $R$ be a **commutative ring with unity** in the sense of the entry on rings (so $R$ is not the zero ring and $0 \ne 1$). The elements $0$, $1$, sums $a + b$, products $ab$, additive inverses $-a$ and differences $a - b$ in $R$ are written as in the entry on rings. Below, $m$, $n$, $p$, $q$ are natural numbers and $\{1, \dots, n\}$ is as in the entry on finite sets. Functions defined by their values are those of (1) of the recursion theorem, and two functions with the same domain are equal when they take the same value at every point.

**Sequences of elements of $R$.** $R^n$ is the set of all functions from $\{1, \dots, n\}$ to $R$. For $x \in R^n$ we write $x(k)$ as $x_k$ and $x = (x_1, \dots, x_n)$. For $x, y \in R^n$ and $c \in R$, $x + y$ is the function whose value at every $k$ is $x_k + y_k$, and $cx$ is the function whose value at every $k$ is $c x_k$. For $k \in \{1, \dots, n\}$, $e_k \in R^n$ is the function with value $1$ at $k$ and value $0$ elsewhere. The product $cx$ by an element $c$ of $R$ is called **scalar multiplication**, and $c$ is then called a **scalar**.

**Matrices.** $A$ is an **$m \times n$ matrix over $R$** exactly when $A$ is a function from the Cartesian product $\{1, \dots, m\} \times \{1, \dots, n\}$ to $R$. The set of all $m \times n$ matrices over $R$ is written $M_{m \times n}(R)$, and the set of square matrices is written $M_{n \times n}(R)$. The value of $A$ at $(j, k)$ is written $A_{j,k}$ and called the **$(j, k)$ entry** of $A$; $j$ is the row index and $k$ the column index. Entries of a matrix named by a single capital letter are also written with the same lowercase letter ($a_{j,k}$, $b_{j,k}$), and entries of a matrix given by an expression are written with parentheses, as in $(A + B)_{j,k}$. We display $A$ as a rectangular array with $a_{j,k}$ in the $k$-th place of the $j$-th line. For $k \in \{1, \dots, n\}$, the element $\mathbf{a}_k = (a_{1,k}, \dots, a_{m,k})$ of $R^m$ whose value at $j$ is $a_{j,k}$ is the **$k$-th column** of $A$; for $j \in \{1, \dots, m\}$, the element $(a_{j,1}, \dots, a_{j,n})$ of $R^n$ whose value at $k$ is $a_{j,k}$ is the **$j$-th row** of $A$. For $A, B \in M_{m \times n}(R)$ and $c \in R$, $A + B$ is the matrix with value $a_{j,k} + b_{j,k}$ at every $(j, k)$, and $cA$ is the matrix with value $c a_{j,k}$. The matrix all of whose entries are $0$ is called the **zero matrix** and written $O$ (of the size required by the context), and $-A$ is the matrix whose $(j, k)$ entry is $-a_{j,k}$.

The following hold. Below, $x, y \in R^n$, $A, B \in M_{m \times n}(R)$ and $c, d \in R$.

1. ($R^n$)
   - (i) $R^n$ is an abelian group under this addition; its identity is the function $(0, \dots, 0)$ all of whose values are $0$, and the inverse of $x$ is $(-x_1, \dots, -x_n)$. We use the additive notation of the entry on groups of numbers for $R^n$ and write its identity as $0$. $x = y$ exactly when $x_k = y_k$ for every $k$.
   - (ii) $c(dx) = (cd)x$, $(c + d)x = cx + dx$, $c(x + y) = cx + cy$ and $1x = x$.
   - (iii) (Entries) If $k \in \{1, \dots, n\}$, $s$, $t$ are integers with $s - 1 \le t$, and $y_i \in R^n$ is given for each index $i$ with $s \le i \le t$, then $\bigl(\sum_{i=s}^{t} y_i\bigr)_k = \sum_{i=s}^{t} (y_i)_k$. The sum on the left is the finite sum in the additive group $R^n$ and the sum on the right is that in $R$, in the sense of the entry on finite sums in a ring. Also $(cx)_k = c x_k$.
   - (iv) $x = \sum_{k=1}^{n} x_k e_k$.
   - (v) If $R$ is a field $F$, then $R^n$ with its two operations is $F^n$ with its two operations from (3) of the entry on vector spaces over a field, and $e_k$ is the $e_k$ of the standard basis in (4) of the entry on bases over a field. In particular $R^n$ is a vector space over $F$. If $R = \mathbb{R}$, then $R^n$ with its two operations is $\mathbb{R}^n$ with its two operations from the entry on spaces of real-valued functions, and $e_k$ is the $e_k$ of the entry on the standard basis.
2. (Operations and equality in $M_{m \times n}(R)$)
   - (i) $M_{m \times n}(R)$ is an abelian group under this addition; its identity is the zero matrix $O$ and the inverse of $A$ is $-A$. Moreover $c(dA) = (cd)A$, $(c + d)A = cA + dA$, $c(A + B) = cA + cB$ and $1A = A$. Hence if $R$ is a field $F$, then $M_{m \times n}(F)$ is a vector space over $F$ with these two operations.
   - (ii) $A = B$ exactly when $a_{j,k} = b_{j,k}$ for every $(j, k)$, exactly when $\mathbf{a}_k = \mathbf{b}_k$ for every $k$, and exactly when the $j$-th row of $A$ equals the $j$-th row of $B$ for every $j$.
3. (Defining a matrix by columns or rows) If $v_1, \dots, v_n$ is a sequence of length $n$ of elements of $R^m$, there is exactly one element of $M_{m \times n}(R)$ whose $k$-th column is $v_k$ for every $k$, and its $(j, k)$ entry is $(v_k)_j$. If $w_1, \dots, w_m$ is a sequence of length $m$ of elements of $R^n$, there is exactly one element of $M_{m \times n}(R)$ whose $j$-th row is $w_j$ for every $j$, and its $(j, k)$ entry is $(w_j)_k$. The $k$-th column of $A + B$ is $\mathbf{a}_k + \mathbf{b}_k$ and that of $cA$ is $c\mathbf{a}_k$; the same holds for rows.
4. (Identity matrix) There is exactly one element of $M_{n \times n}(R)$ whose $(j, k)$ entry is $1$ when $j = k$ and $0$ when $j \ne k$. It is called the **identity matrix** and written $I_n$. The $(j, j)$ entries of a square matrix are called its **diagonal entries**. The $k$-th column and the $k$-th row of $I_n$ are both $e_k$. $D \in M_{n \times n}(R)$ is a **diagonal matrix** exactly when $d_{j,k} = 0$ for all $j$, $k$ with $j \ne k$. For a sequence $d_1, \dots, d_n$ of length $n$ of elements of $R$, there is exactly one diagonal matrix whose $(k, k)$ entry is $d_k$; it is written $\operatorname{diag}(d_1, \dots, d_n)$, and its $k$-th column is $d_k e_k$. $A \in M_{n \times n}(R)$ is **upper triangular** exactly when $a_{j,k} = 0$ for all $j$, $k$ with $j > k$, and **lower triangular** exactly when $a_{j,k} = 0$ for all $j$, $k$ with $j < k$.
5. (Size) If $A$ is both an $m \times n$ and a $p \times q$ matrix over $R$, then $m = p$ and $n = q$. Hence each matrix determines its number of rows $m$ and its number of columns $n$.
6. (Matrices transported entrywise) Let $S$ be a commutative ring with unity and $\varphi : R \to S$ a function. For $x \in R^n$, $\varphi(x)$ is the element of $S^n$ whose value at every $k$ is $\varphi(x_k)$, and for $A \in M_{m \times n}(R)$, $\varphi(A)$ is the element of $M_{m \times n}(S)$ whose value at every $(j, k)$ is $\varphi(a_{j,k})$. This is called the matrix obtained from $A$ by **applying $\varphi$ entrywise**. The notations $\varphi(x)$ and $\varphi(A)$ are used in this sense only for elements of $R^n$ and for matrices. The $k$-th column of $\varphi(A)$ is $\varphi(\mathbf{a}_k)$, and its $j$-th row is the image of the $j$-th row of $A$.
   - (i) If $T$ is a commutative ring with unity and $\psi : S \to T$ is a function, then $(\psi \circ \varphi)(A) = \psi(\varphi(A))$ and $(\psi \circ \varphi)(x) = \psi(\varphi(x))$. For the identity function $i_R$, $i_R(A) = A$ and $i_R(x) = x$.
   - (ii) If $\varphi$ is a ring homomorphism, then $\varphi(A + B) = \varphi(A) + \varphi(B)$, $\varphi(cA) = \varphi(c)\varphi(A)$, $\varphi(-A) = -\varphi(A)$, $\varphi(O) = O$, and $\varphi(x + y) = \varphi(x) + \varphi(y)$, $\varphi(cx) = \varphi(c)\varphi(x)$, $\varphi(0) = 0$.
   - (iii) If $\varphi$ is a ring homomorphism with $\varphi(1) = 1$, then $\varphi(I_n) = I_n$ and $\varphi(e_k) = e_k$ for every $k$.
   - (iv) If $\varphi$ is injective, then $\varphi(A) = \varphi(B)$ implies $A = B$, and $\varphi(x) = \varphi(y)$ implies $x = y$.
7. (The real case) If $R = \mathbb{R}$ (by (2) of the entry on examples of rings), then $M_{m \times n}(\mathbb{R})$ is the same set as $M_{m \times n}$ of the entry on matrices, and entries, columns, rows, addition, scalar multiplication, the zero matrix, $-A$ and the identity matrix $I_n$ are the same as there; diagonal matrices, $\operatorname{diag}(d_1, \dots, d_n)$, and upper and lower triangular matrices are those of the entries on diagonalizability and on eigenvalues of triangular matrices. In particular $M_{n \times n}(\mathbb{R})$ is the underlying set of the ring $M_n(\mathbb{R})$ of (5) of the entry on examples of rings, and the addition of that ring is the addition of this entry.
8. (Real and complex matrices) $\mathbb{C}$ is a field. Elements of $M_{m \times n}(\mathbb{C})$ are called **complex matrices** and elements of $M_{m \times n}(\mathbb{R})$ **real matrices**. $\iota : \mathbb{R} \to \mathbb{C}$ is the function of (2) of the entry on the complex field. For a real matrix $A$ and $x \in \mathbb{R}^n$, the elements $\iota(A) \in M_{m \times n}(\mathbb{C})$ and $\iota(x) \in \mathbb{C}^n$ of (6) are called the matrix and the sequence **carried to the complex numbers**. For a complex matrix $M$ and $z \in \mathbb{C}^n$, the results of applying complex conjugation entrywise are written $\overline{M}$, $\overline{z}$ and called the **conjugate matrix** and the conjugate sequence. The real matrices obtained by applying the functions $\operatorname{Re}, \operatorname{Im} : \mathbb{C} \to \mathbb{R}$ entrywise are written $\operatorname{Re} M$, $\operatorname{Im} M$ and called the **real part** and the **imaginary part** of $M$; likewise $\operatorname{Re} z$, $\operatorname{Im} z \in \mathbb{R}^n$.
   - (i) $\iota$ and complex conjugation are both injective ring homomorphisms sending $1$ to $1$. Hence (ii)–(iv) of (6) apply to $\iota(A)$ and $\overline{M}$; for example $\iota(I_n) = I_n$, $\overline{I_n} = I_n$ and $\overline{cM} = \overline{c}\,\overline{M}$.
   - (ii) $\overline{\overline{M}} = M$ and $\overline{\overline{z}} = z$.
   - (iii) $M = \iota(\operatorname{Re} M) + i\,\iota(\operatorname{Im} M)$ and $z = \iota(\operatorname{Re} z) + i\,\iota(\operatorname{Im} z)$, where $i$ is the imaginary unit and $i\,\iota(\operatorname{Im} M)$ is a scalar multiple. For real matrices $A$, $B$, $\operatorname{Re}(\iota(A) + i\,\iota(B)) = A$ and $\operatorname{Im}(\iota(A) + i\,\iota(B)) = B$; in particular $\operatorname{Re} \iota(A) = A$ and $\operatorname{Im} \iota(A) = O$. The same holds for elements of $\mathbb{R}^n$.
   - (iv) A complex matrix $M$ equals $\iota(A)$ for some real matrix $A$ exactly when $\overline{M} = M$; then $A$ is unique and $A = \operatorname{Re} M$. The same holds for elements $z$ of $\mathbb{C}^n$. In particular $\overline{\iota(A)} = \iota(A)$ for every real matrix $A$.

Matrices with $m = 0$ or $n = 0$ are not treated in this entry.
:::

## 직관

선형대수 강의의 행렬은 칸마다 실수를 적은 표였습니다. 표를 만들고, 칸끼리 더하고, 칸마다 같은 수를 곱하는 데는 실수의 덧셈과 곱셈과 그 계산 법칙만 쓰입니다. 그래서 실수 대신 복소수, $\mathbb{Z}_5$의 원소, 다항식처럼 더하고 곱할 수 있고 곱셈의 교환법칙과 단위원을 갖춘 것, 곧 단위원을 갖는 가환환의 원소를 칸에 적어도 같은 정의를 쓸 수 있습니다. 이 항목은 칸에 적는 것을 단위원을 갖는 가환환 $R$의 원소로 둡니다. 체로 두지 않는 까닭은 성분이 다항식인 행렬도 같은 정의로 다루려는 것이고, 다항식 전체는 체가 아닙니다.

비유하자면 행렬은 엑셀의 표이고 $R$는 칸에 넣을 수 있는 값의 종류입니다. 칸의 값끼리 더하는 규칙만 정해져 있으면 표끼리 칸마다 더할 수 있고((2)), 값의 종류를 바꾸는 함수가 있으면 표 전체를 칸마다 바꿀 수 있습니다((6)). 이 비유에서 "값의 종류"가 정의의 $R$이고, "칸"이 정의역 $\{1, \dots, m\} \times \{1, \dots, n\}$의 원소입니다.

$R$가 체가 아니면 실수에서 당연하던 일이 깨질 수 있습니다. $\mathbb{Z}_6$에서는 $[2][3] = [0]$이므로 $0$이 아닌 스칼라를 곱해 영행렬이 되는 영행렬이 아닌 행렬이 있습니다(아래 반례). 체 위에서는 $(2)$의 (i)에 의해 $M_{m \times n}(F)$가 벡터공간이므로 이런 일이 없습니다.

(8)은 실행렬을 복소 행렬로 옮기는 방법을 정합니다. 강의 "복소수"는 $\mathbb{R} \subseteq \mathbb{C}$로 보지 않고 실수를 $\iota$로 옮겼으므로, 실행렬도 성분마다 $\iota$로 옮긴 $\iota(A)$로 복소 행렬이 됩니다. 켤레 행렬이 자기 자신과 같은 복소 행렬이 정확히 이렇게 옮긴 것입니다((8)의 (iv)).

## 증명

:::idea
모든 주장은 성분 하나하나에서 $R$의 계산 법칙이나 함수의 성질을 확인하고, 함수의 같음으로 모으는 것이다.
:::

:::hint
(1)의 (iv)는 양쪽의 $j$번째 값을 비교한다. 오른쪽의 합에서 $k = j$인 항만 $0$이 아니다.
:::

:::hint
(8)의 (iv)에서 켤레가 자기 자신인 복소수는 실수인 복소수이다.
:::

:::proof
**쓰는 사실.** $R$는 단위원을 갖는 가환환이므로 덧셈은 아벨군을 이루고, 곱셈은 결합법칙과 교환법칙을 만족하며, 양쪽 분배법칙이 성립하고, $1$은 곱셈의 항등원이다([[ring|환]]의 정의). $a0 = 0$은 [[ring-basic-properties|환의 기본 성질]]의 (1)이다. 함수는 값으로 정하고([[recursion-theorem|재귀 정리]]의 (1)), 정의역이 같은 두 함수는 모든 점에서 값이 같을 때 같다([[function|함수]]). 합의 성질은 [[finite-sums-in-a-ring|환의 유한 합]]의 번호로 인용한다.

**1의 증명.** (i) $x, y, z \in R^n$과 $k \in \{1, \dots, n\}$에 대하여 덧셈의 결합법칙에 의해 $((x + y) + z)_k = (x_k + y_k) + z_k = x_k + (y_k + z_k) = (x + (y + z))_k$이고, 교환법칙에 의해 $(x + y)_k = (y + x)_k$이다. 모든 값이 $0$인 함수 $o$는 $(x + o)_k = x_k + 0 = x_k$이므로 $x + o = x$이고 교환법칙에 의해 $o + x = x$이다. 값이 $-x_k$인 함수 $x'$은 $(x + x')_k = 0 = o_k$이므로 $x + x' = o = x' + x$이다. 따라서 [[group|군]]의 정의에 의해 $(R^n, +)$는 아벨군이고 항등원은 $o$, $x$의 역원은 $x'$이다. 마지막 문장은 함수의 같음이다.

(ii) $k$번째 값에서 $(c(dx))_k = c(d x_k) = (cd) x_k$는 곱셈의 결합법칙, $((c + d)x)_k = (c + d)x_k = c x_k + d x_k$는 오른쪽 분배법칙, $(c(x + y))_k = c(x_k + y_k) = c x_k + c y_k$는 왼쪽 분배법칙, $(1x)_k = 1 x_k = x_k$는 $1$이 곱셈의 항등원이라는 것이다. 각 등식의 양쪽은 모든 $k$에서 값이 같으므로 같다.

(iii) $k$를 고정하면 값이 $x_k$인 함수 $\pi_k : R^n \to R$가 있고, $\pi_k(x + y) = x_k + y_k = \pi_k(x) + \pi_k(y)$이므로 $\pi_k$는 덧셈군 $(R^n, +)$에서 $(R, +)$로의 [[group-homomorphism|군 준동형]]이다. 환의 유한 합의 (7)에 의해 $\pi_k\bigl(\sum_{i=s}^{t} y_i\bigr) = \sum_{i=s}^{t} \pi_k(y_i)$이고, 이것이 주장이다. $(cx)_k = c x_k$는 스칼라배의 정의이다.

(iv) $j \in \{1, \dots, n\}$이라 하자. (iii)에 의해 $\bigl(\sum_{k=1}^{n} x_k e_k\bigr)_j = \sum_{k=1}^{n} x_k (e_k)_j$이다. 이 합의 $k = j$인 항은 $x_j 1 = x_j$이고, $k \ne j$인 항은 $x_k 0 = 0$이다. 환의 유한 합의 (6)의 (v)에 의해 합은 $x_j$이다. 모든 $j$에서 값이 같으므로 (i)에 의해 $x = \sum_{k=1}^{n} x_k e_k$이다.

(v) 체는 단위원을 갖는 가환환이다([[field|체]]의 정의). [[vector-space-over-a-field|체 위의 벡터공간]]의 (3)에서 $F^n$은 $\{1, \dots, n\}$에서 $F$로의 함수 전체의 집합이고, $x + y$와 $\alpha x$는 값이 $x_k + y_k$, $\alpha x_k$인 함수이다. 이것은 이 항목의 정의와 글자 그대로 같다. [[basis-over-a-field|체 위의 기저와 좌표]]의 (4)의 $e_k$도 $k$번째 값이 $1$이고 나머지가 $0$인 함수이므로 같다. 그 항목의 (3)의 (i)에 의해 $F^n$은 $F$ 위의 벡터공간이다. $R = \mathbb{R}$이면 $\mathbb{R}$은 체이고([[field|체]]의 (4)), 체 위의 벡터공간의 (3)의 (iii)에 의해 $F^n$과 그 두 연산은 [[real-function-space|실숫값 함수의 공간과 ℝⁿ]]의 $\mathbb{R}^n$과 그 두 연산과 같으며, 체 위의 기저와 좌표의 (7)에 의해 $e_k$는 [[standard-basis|표준기저]]의 $e_k$이다.

**2의 증명.** (i) (1)의 (i), (ii)의 증명의 계산을 번호 $k$ 대신 성분의 자리 $(j, k)$마다 그대로 한다. 곧 덧셈은 결합법칙과 교환법칙을 만족하고, 영행렬 $O$가 항등원이며, $A + (-A) = O = (-A) + A$이고, 네 등식은 $(j, k)$ 성분마다 곱셈의 결합법칙, 양쪽 분배법칙, $1a = a$이다. $R$가 체 $F$이면 이것은 [[vector-space-over-a-field|체 위의 벡터공간]]의 정의의 두 조건(덧셈이 아벨군이고 스칼라배의 조건 (i)–(iv))이다.

(ii) 첫째는 함수의 같음이다. 모든 $k$에서 $\mathbf{a}_k = \mathbf{b}_k$이면 모든 $(j, k)$에서 $a_{j,k} = (\mathbf{a}_k)_j = (\mathbf{b}_k)_j = b_{j,k}$이므로 $A = B$이고, $A = B$이면 열은 성분으로 정해지므로 같다. 행에 대해서도 $j$번째 행의 $k$번째 값이 $a_{j,k}$이므로 같은 논증이 된다.

**3의 증명.** 각 $(j, k)$에 $(v_k)_j \in R$가 정해지므로 값이 $(v_k)_j$인 함수 $A : \{1, \dots, m\} \times \{1, \dots, n\} \to R$가 있다. 그 $k$번째 열의 $j$번째 값은 $(v_k)_j$이므로 (1)의 (i)에 의해 $\mathbf{a}_k = v_k$이다. 모든 $k$에서 $k$번째 열이 $v_k$인 행렬이 둘이면 두 행렬의 열이 모두 같으므로 (2)의 (ii)에 의해 같다. 행으로 정하는 것은 값이 $(w_j)_k$인 함수로 같은 논증을 한다. $A + B$의 $k$번째 열의 $j$번째 값은 $a_{j,k} + b_{j,k} = (\mathbf{a}_k + \mathbf{b}_k)_j$이고, $cA$의 $k$번째 열의 $j$번째 값은 $c a_{j,k} = (c\mathbf{a}_k)_j$이다. 행에 대해서도 같은 계산이다.

**4의 증명.** 각 $(j, k)$에 $j = k$이면 $1$, 아니면 $0$을 값으로 하는 함수가 있고, (2)의 (ii)에 의해 하나뿐이다. $I_n$의 $k$번째 열의 $j$번째 값은 $j = k$이면 $1$, 아니면 $0$이므로 $(e_k)_j$와 같고, $k$번째 행의 $j$번째 값 $(I_n)_{k,j}$도 $k = j$이면 $1$, 아니면 $0$이므로 $(e_k)_j$와 같다. $\operatorname{diag}(d_1, \dots, d_n)$은 각 $(j, k)$에 $j = k$이면 $d_k$, 아니면 $0$을 값으로 하는 함수로 있고, 대각행렬이며 $(k, k)$ 성분이 $d_k$인 행렬은 모든 성분이 이것과 같으므로 (2)의 (ii)에 의해 하나뿐이다. 그 $k$번째 열의 $j$번째 값은 $j = k$이면 $d_k = d_k 1$, 아니면 $0 = d_k 0$이므로 $(d_k e_k)_j$와 같다([[ring-basic-properties|환의 기본 성질]]의 (1)).

**5의 증명.** $A$는 집합으로서 하나이므로 [[function|함수]]에 의해 두 정의역 $\{1, \dots, m\} \times \{1, \dots, n\}$과 $\{1, \dots, p\} \times \{1, \dots, q\}$가 같다. [[prime-number]]의 진술에서 받아들인 (Z1)에 의해 자연수 $m$, $n$, $p$, $q$는 $1$ 이상이므로 $(m, 1)$은 왼쪽 집합에 속하고, 따라서 오른쪽 집합에 속하므로 [[cartesian-product|곱집합]]의 진술에 의해 $m \le p$이다. 같은 방식으로 $(p, 1)$에서 $p \le m$, $(1, n)$에서 $n \le q$, $(1, q)$에서 $q \le n$이다. [[well-ordering-principle|정렬 원리]] 항목의 (L2)에 의해 $m = p$이고 $n = q$이다.

**6의 증명.** 각 $k$에 $\varphi(x_k) \in S$가, 각 $(j, k)$에 $\varphi(a_{j,k}) \in S$가 정해지므로 $\varphi(x)$와 $\varphi(A)$가 있다. $\varphi(A)$의 $k$번째 열의 $j$번째 값은 $\varphi(a_{j,k}) = (\varphi(\mathbf{a}_k))_j$이고, 행도 같다.

(i) [[function-composition|합성]]의 정의에 의해 모든 성분에서 $(\psi \circ \varphi)(a_{j,k}) = \psi(\varphi(a_{j,k}))$이고, [[inverse-function|항등함수]]의 정의에 의해 $i_R(a_{j,k}) = a_{j,k}$이다. $x$에 대해서도 같다.

(ii) [[ring-homomorphism|환 준동형]]의 정의에 의해 $\varphi(a_{j,k} + b_{j,k}) = \varphi(a_{j,k}) + \varphi(b_{j,k})$이고 $\varphi(c a_{j,k}) = \varphi(c)\varphi(a_{j,k})$이며, 그 항목의 (1)에 의해 $\varphi(-a_{j,k}) = -\varphi(a_{j,k})$이고 $\varphi(0) = 0$이다. 모든 성분에서 양쪽의 값이 같으므로 네 등식이 성립한다. $x$, $y$에 대해서도 같다.

(iii) $\varphi(1) = 1$이고 $\varphi(0) = 0$이므로 $\varphi(I_n)$과 $I_n$은 모든 성분이 같고, $\varphi(e_k)$와 $e_k$는 모든 값이 같다.

(iv) $\varphi(A) = \varphi(B)$이면 모든 $(j, k)$에서 $\varphi(a_{j,k}) = \varphi(b_{j,k})$이고, $\varphi$가 [[injective-surjective-bijective|단사]]이므로 $a_{j,k} = b_{j,k}$이다. (2)의 (ii)에 의해 $A = B$이다. $x$, $y$도 같다.

**7의 증명.** [[matrix|행렬]]에서 $M_{m \times n}$은 $\{1, \dots, m\} \times \{1, \dots, n\}$에서 $\mathbb{R}$로의 함수 전체의 집합이므로 $M_{m \times n}(\mathbb{R})$와 같은 집합이다. [[ring-examples|환의 예]]의 (2)에 의해 환 $\mathbb{R}$의 덧셈, 곱셈, $0$, $1$, $-a$는 실수의 것이다. 행렬의 (1)의 덧셈과 스칼라배, 영행렬, $-A$는 성분마다 실수의 연산으로 정한 것이므로 이 항목의 것과 모든 성분에서 같다. 그 항목의 $k$번째 열 $\mathbf{a}_k$는 $j$번째 값이 $a_{j,k}$인 $\mathbb{R}^m$의 원소이고, (1)의 (v)에 의해 $\mathbb{R}^m$은 이 항목의 $R^m$과 같은 집합이므로 열이 같다. 행도 같다. 행렬의 (6)의 $I_n$은 이 항목의 $I_n$과 모든 성분이 같다. [[diagonalizable|대각화 가능]]의 대각행렬과 $\operatorname{diag}(\lambda_1, \dots, \lambda_n)$, [[eigenvalues-of-triangular-matrix|삼각행렬의 고윳값]]의 위삼각행렬과 아래삼각행렬은 성분에 대한 같은 조건으로 정의되어 있으므로 이 항목의 것과 같다. 환의 예의 (5)의 환 $M_n(\mathbb{R})$의 집합은 $M_{n \times n}$이고 그 덧셈은 행렬의 덧셈이므로 마지막 문장이 성립한다.

**8의 증명.** [[complex-field]]의 (1)에 의해 $\mathbb{C}$는 체이므로 단위원을 갖는 가환환이고, $\mathbb{R}$도 그렇다.

(i) [[complex-field]]의 (2)에 의해 $\iota$는 단사인 환 준동형이고 그 (i)에 의해 $\iota(1) = 1$이다. [[complex-conjugate|켤레복소수]]의 (6)에 의해 켤레를 취하는 함수는 환 동형사상이므로 단사인 환 준동형이다. $\mathbb{C}$의 $1$은 $\iota(1)$이므로 켤레복소수의 (4)에 의해 $\overline{1} = 1$이다. 따라서 (6)의 (ii)–(iv)를 쓸 수 있고, 예로 든 등식은 (6)의 (iii)과 (ii)이다.

(ii) 켤레복소수의 (1)에 의해 모든 복소수 $w$에서 $\overline{\overline{w}} = w$이므로, 켤레를 취하는 함수를 두 번 합성한 것은 항등함수 $i_{\mathbb{C}}$이다. (6)의 (i)에 의해 $\overline{\overline{M}} = i_{\mathbb{C}}(M) = M$이고, $z$도 같다.

(iii) [[complex-field]]의 (4)와 그 (3)의 (i)의 읽는 약속에 의해 모든 복소수 $w$에서 $w = \iota(\operatorname{Re} w) + \iota(\operatorname{Im} w) i$이고, 곱셈의 교환법칙에 의해 이것은 $\iota(\operatorname{Re} w) + i\,\iota(\operatorname{Im} w)$이다. $\iota(\operatorname{Re} M) + i\,\iota(\operatorname{Im} M)$의 $(j, k)$ 성분은 정의에 의해 $\iota(\operatorname{Re} m_{j,k}) + i\,\iota(\operatorname{Im} m_{j,k})$이므로 $m_{j,k}$와 같다. (2)의 (ii)에 의해 첫 등식이 성립하고, $z$도 같다. 실수 $a$, $b$에 대하여 [[complex-field]]의 (4)와 곱셈의 교환법칙에 의해 $\iota(a) + i\,\iota(b) = a + bi$이고 $\operatorname{Re}(a + bi) = a$, $\operatorname{Im}(a + bi) = b$이다. 성분마다 이것을 쓰면 $\operatorname{Re}(\iota(A) + i\,\iota(B)) = A$, $\operatorname{Im}(\iota(A) + i\,\iota(B)) = B$이다. $B = O$로 두면 $\iota(O) = O$((6)의 (ii))와 $i O = O$이므로 $\operatorname{Re} \iota(A) = A$, $\operatorname{Im} \iota(A) = O$이다. $\mathbb{R}^n$의 원소도 같다.

(iv) $M = \iota(A)$이면 모든 성분은 $\iota(a_{j,k})$이고, 켤레복소수의 (4)에 의해 $\overline{\iota(a_{j,k})} = \iota(a_{j,k})$이므로 $\overline{M} = M$이다. 거꾸로 $\overline{M} = M$이면 모든 성분에서 $\overline{m_{j,k}} = m_{j,k}$이고, 켤레복소수의 (4)에 의해 $m_{j,k}$는 실수인 복소수, 곧 $\operatorname{Im} m_{j,k} = 0$이며, [[complex-field]]의 (2)의 (iii)에 의해 $m_{j,k} = \iota(\operatorname{Re} m_{j,k})$이다. 따라서 $M = \iota(\operatorname{Re} M)$이다. $\iota(A) = \iota(A')$이면 (i)과 (6)의 (iv)에 의해 $A = A'$이므로 $A$는 하나뿐이고, (iii)에 의해 $A = \operatorname{Re} \iota(A) = \operatorname{Re} M$이다. $z$에 대해서도 같은 논증이 된다. 마지막 문장은 앞의 방향이다.
:::

## 예시와 반례

:::example[복소 행렬의 켤레와 실수부, 허수부]
$$
M = \begin{pmatrix} 2 - i & 0 \\ 3i & -1 \end{pmatrix} \in M_{2 \times 2}(\mathbb{C})
$$
라 하자. [[complex-conjugate|켤레복소수]]의 (1)에 의해 성분마다 켤레를 취하면
$$
\overline{M} = \begin{pmatrix} 2 + i & 0 \\ -3i & -1 \end{pmatrix}
$$
이다. $(2, 1)$ 성분이 $3i \ne -3i$이므로 (2)의 (ii)에 의해 $\overline{M} \ne M$이고, (8)의 (iv)에 의해 $M$은 어떤 실행렬을 $\iota$로 옮긴 것이 아니다. [[complex-field]]의 (4)에 의해 성분의 실수부와 허수부는 $\operatorname{Re}(2 - i) = 2$, $\operatorname{Im}(2 - i) = -1$, $\operatorname{Re}(3i) = 0$, $\operatorname{Im}(3i) = 3$이고 나머지는 $\operatorname{Re} 0 = \operatorname{Im} 0 = 0$, $\operatorname{Re}(-1) = -1$, $\operatorname{Im}(-1) = 0$이므로
$$
\operatorname{Re} M = \begin{pmatrix} 2 & 0 \\ 0 & -1 \end{pmatrix}
$$
이고
$$
\operatorname{Im} M = \begin{pmatrix} -1 & 0 \\ 3 & 0 \end{pmatrix}
$$
이다. (8)의 (iii)을 성분으로 확인하면 $(1, 1)$ 성분은 $2 + i(-1) = 2 - i$, $(2, 1)$ 성분은 $0 + i \cdot 3 = 3i$이다.
:::

:::example[정수 행렬을 법 3으로 줄인 행렬]
$\mathbb{Z}$는 단위원을 갖는 가환환이다([[ring-examples|환의 예]]의 (1)). 각 정수 $n$을 $[n] \in \mathbb{Z}_3$로 보내는 함수 $\rho$는 환 준동형이고([[ring-homomorphism|환 준동형]]의 (7)의 (i)) $\rho(1) = [1]$이다. 정수 행렬
$$
A = \begin{pmatrix} 4 & -2 & 3 \\ 0 & 7 & 5 \end{pmatrix} \in M_{2 \times 3}(\mathbb{Z})
$$
를 성분마다 $\rho$로 옮기면 [[integers-modulo-n|법 n의 정수]]에서 $[4] = [1]$, $[-2] = [1]$, $[3] = [0]$, $[7] = [1]$, $[5] = [2]$이므로
$$
\rho(A) = \begin{pmatrix} [1] & [1] & [0] \\ [0] & [1] & [2] \end{pmatrix}
$$
이다. (6)의 (ii)에 의해 $\rho(2A) = \rho(2)\rho(A) = [2]\rho(A)$이고, 실제로 $2A$의 $(2, 3)$ 성분 $10$은 $[10] = [1]$로, $[2][2] = [4] = [1]$과 같다.
:::

:::counterexample[영인자가 있는 환 위의 행렬의 스칼라배]
$\mathbb{Z}_6$은 단위원 $[1]$을 갖는 가환환이다([[ring-examples|환의 예]]의 (3)). $A \in M_{1 \times 2}(\mathbb{Z}_6)$를 $A = \begin{pmatrix} [2] & [4] \end{pmatrix}$로 두면 $[3]A = \begin{pmatrix} [6] & [12] \end{pmatrix} = \begin{pmatrix} [0] & [0] \end{pmatrix} = O$이다. 스칼라 $[3]$도 $A$도 $0$이 아닌데 스칼라배가 영행렬이다. 체 $F$ 위에서는 (2)의 (i)에 의해 $M_{m \times n}(F)$가 벡터공간이므로 [[vector-space-over-a-field|체 위의 벡터공간]]의 (1)의 (ii)에 의해 이런 일이 없다. 그래서 행렬의 정의는 가환환 위에서 하더라도, 벡터공간의 성질은 체 위에서만 쓴다.
:::

:::counterexample[단위원을 0으로 보내는 준동형으로 옮긴 단위행렬]
모든 실수를 $0$으로 보내는 영 준동형 $\zeta : \mathbb{R} \to \mathbb{R}$([[ring-homomorphism|환 준동형]]의 (7)의 (iii))은 환 준동형이지만 $\zeta(1) = 0 \ne 1$이다. 성분마다 옮기면 $\zeta(I_2) = O$이므로 $\zeta(I_2) \ne I_2$이다. (6)의 (iii)의 가정 $\varphi(1) = 1$은 빼면 결론이 깨질 수 있다. 덧셈과 스칼라배에 관한 (6)의 (ii)는 이 $\zeta$에서도 성립한다(양쪽이 모두 영행렬이다).
:::

## 확인 질문

:::check[정수 행렬 $A$를 성분마다 법 $3$으로 줄인 행렬이 영행렬인 것은 언제인가?]
모든 성분이 $3$의 배수일 때이고 그때뿐이다. $\rho(A) = O$는 모든 $(j, k)$에서 $\rho(a_{j,k}) = [0]$, 곧 $a_{j,k} \in \operatorname{Ker} \rho$라는 것이고, [[ring-homomorphism|환 준동형]]의 (7)의 (i)에 의해 $\operatorname{Ker} \rho = 3\mathbb{Z}$이다.
:::

:::check[복소 행렬 $M$이 $\overline{M} = -M$을 만족하면 $\operatorname{Re} M$은 무엇인가?]
영행렬이다. 성분마다 보면 $\overline{m_{j,k}} = -m_{j,k}$이고, [[complex-conjugate|켤레복소수]]의 (4)에 의해 이것은 $\operatorname{Re} m_{j,k} = 0$과 같다. 따라서 (8)의 (iii)에 의해 $M = \iota(O) + i\,\iota(\operatorname{Im} M) = i\,\iota(\operatorname{Im} M)$이다.
:::
