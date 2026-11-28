---
title: 멱영사상의 예
title_en: Examples of Nilpotent Maps
aliases: [대각성분과 그 아래가 0 인 행렬, 고윳값이 0 뿐인 멱영이 아닌 행렬, 멱영행렬의 합과 곱, strictly upper triangular matrix, examples of nilpotent matrices]
kind: proposition
field: linear-algebra
msc: ["15A21"]
level: undergrad
summary: 대각성분과 그 아래의 성분이 모두 0 인 n × n 행렬은 n 제곱이 영행렬인 멱영행렬이다. 실수에서는 고윳값이 0 뿐이어도 멱영이 아닌 3 × 3 행렬이 있고, 두 멱영행렬의 합과 곱은 멱영이 아닐 수 있다.
requires: [real-number-arithmetic, prime-number, well-ordering-principle, mathematical-induction, finite-sum-of-vectors, standard-basis, linear-independence, dimension, matrix, matrix-vector-product, matrix-product, matrix-product-properties, change-of-basis-and-similarity, eigenvalue-and-eigenvector, eigenvalue-examples, power-of-linear-map, polynomial-on-eigenvectors-and-invariant-subspaces, power-of-a-real-number, jordan-block, nilpotent-map, jordan-chain, independence-of-jordan-chains, jordan-basis-of-nilpotent-map]
proof: full
sources:
  - ref: hefferon-linear-algebra
    loc: "5장 Similarity, III Nilpotence, III.2 Strings 의 예, src/jc/jc3.tex:1132–1234; III.2 연습문제, src/jc/jc3.tex:1432–1463, 1505–1515, 1638–1659, 2089–2091; IV.1 연습문제, src/jc/jc4.tex:1338–1340; IV.2 Jordan Canonical Form 의 le:NilIffOnlyEigenZero, src/jc/jc4.tex:1789–1811"
    checked: original
    note: "Hefferon 의 5장은 스칼라를 복소수로 둔다. 이 항목은 실수 행렬만 다룬다. (2)는 le:NilIffOnlyEigenZero(jc4.tex:1789–1811, 영벡터만 있는 공간이 아닌 공간에서 멱영인 것은 정확히 고윳값이 0 뿐일 때)의 '고윳값이 0 뿐이면 멱영'이 실수 행렬에서는 성립하지 않는다는 것을 보인 것이다. IV.1 연습문제(jc4.tex:1338–1340)도 같은 동치를 보이라고 한다. 출처의 증명은 그 방향에서 고윳값이 0 뿐이면 특성다항식이 x^n 이라고 하고, 변환이 그 특성다항식을 만족한다는 le:MatSatItsCharPoly 를 쓴다(jc4.tex:1805–1810). (3)은 연습문제(jc3.tex:2089–2091, 교환하는 두 멱영행렬의 곱과 합은 멱영)와 대조되는 것으로, 교환하지 않는 두 멱영행렬에서는 합과 곱이 멱영이 아닐 수 있음을 보인다. 예시 '성분이 모두 0 이 아닌 2 × 2 멱영행렬의 조르당 기저'는 출처 III.2 의 예(jc3.tex:1132–1234)가 2 × 2 멱영행렬 (1 −1; 1 −1) 의 string basis 와 닮음을 주는 행렬을 구하는 것과 같은 발상이고, 연습문제(jc3.tex:1432–1463)의 (a)와 연습문제(jc3.tex:1638–1659)의 (a)도 2 × 2 멱영행렬을 다룬다. 예시 '대각성분 위에만 0 이 아닌 성분이 있는 3 × 3 행렬의 사슬 하나'는 연습문제(jc3.tex:1638–1659)가 멱영행렬을 canonical form 으로 바꾸게 하는 것과 같은 발상이고, 연습문제(jc3.tex:1505–1515)는 대각성분과 그 아래가 0 인 5 × 5 행렬의 canonical form 을 구하게 한다((1)의 꼴의 행렬)."
  - ref: treil-linear-algebra-done-wrong
    loc: "4장 1절 연습문제 1.6, p.104; 4장 1.4 Complex vs real spaces, p.102; 9장 4절 Structure of nilpotent operators 의 (4.1), p.266"
    checked: original
    note: "출처 (4.1)(p.266)은 대각성분이 0 이고 그 바로 위의 성분이 1 인 행렬이 멱영이라고 적는다('It is easy to see that the matrix … is nilpotent'). 그 행렬은 (1)의 행렬의 한 경우이다. 출처 4장 연습문제 1.6(p.104)은 멱영 연산자의 고윳값이 0 뿐임을 보이라고 한다. (2)는 그 역이 실수 행렬에서 성립하지 않는 예이다. (2)의 B 의 오른쪽 아래 2 × 2 블록은 출처 4장 1.4(p.102)가 실고윳값이 없는 선형변환의 예로 드는 회전 R_α 의 α = π/2 인 경우이다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(사슬의 일차독립의 R(P) 귀납 통독, 멱영 판정의 두 방향과 V = {0} 의 경계). 독립 검토 없음."
added: 2026-11-28
---

:::statement
행렬, 성분, 영행렬 $O$, 단위행렬 $I_n$은 [[matrix|행렬]]의 것이고, 행렬의 곱은 [[matrix-product|행렬의 곱]], 거듭제곱 $A^k$는 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]], 멱영과 멱영지수는 [[nilpotent-map|멱영사상]], 고윳값은 [[eigenvalue-and-eigenvector|고윳값과 고유벡터]], 표준기저 $e_1, \dots, e_n$은 [[standard-basis|표준기저]]의 것이다.

1. (대각성분과 그 아래가 $0$인 행렬) $n$이 자연수이고 $A$가 $l \le i$인 모든 $i, l \in \{1, \dots, n\}$에서 $a_{i,l} = 0$인 $n \times n$ 행렬이라 하자. 그러면 $0$ 이상인 모든 정수 $k$와 $l < i + k$인 모든 $i, l$에서 $(A^k)_{i,l} = 0$이다. 따라서 $A^n = O$이고, $A$는 멱영이며 그 멱영지수는 $n$ 이하이다.
2. (고윳값이 $0$뿐이지만 멱영이 아닌 행렬)
   $$
   B = \begin{pmatrix} 0 & 0 & 0 \\ 0 & 0 & -1 \\ 0 & 1 & 0 \end{pmatrix}
   $$
   이라 하자. $B$의 고윳값은 정확히 $0$ 하나이고, $0$ 이상인 모든 정수 $k$에서 $B^k \ne O$이다. 따라서 $B$는 멱영이 아니다.
3. (멱영행렬의 합과 곱)
   $$
   E = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}, \qquad F = \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}
   $$
   이라 하자. $E$와 $F$는 멱영지수가 $2$인 멱영행렬이고 $EF \ne FE$이다. $E + F$와 $EF$는 멱영이 아니다. 실제로 $(E + F)^2 = I_2$이고 $(EF)^2 = EF \ne O$이다.
:::

:::english
Matrices, entries, the zero matrix $O$ and the identity matrix $I_n$ are those of the matrix entry; matrix products are those of their entry, powers $A^k$ those of the entry on powers of linear maps and matrices, nilpotency and the index of nilpotency those of the entry on nilpotent maps, eigenvalues those of their entry, and the standard basis $e_1, \dots, e_n$ that of its entry.

1. (Matrices that are zero on and below the diagonal) Let $n$ be a natural number and $A$ an $n \times n$ matrix with $a_{i,l} = 0$ for all $i, l \in \{1, \dots, n\}$ with $l \le i$. Then $(A^k)_{i,l} = 0$ for every integer $k \ge 0$ and all $i, l$ with $l < i + k$. Hence $A^n = O$; $A$ is nilpotent and its index of nilpotency is at most $n$.
2. (A matrix whose only eigenvalue is $0$ but which is not nilpotent) Let
   $$
   B = \begin{pmatrix} 0 & 0 & 0 \\ 0 & 0 & -1 \\ 0 & 1 & 0 \end{pmatrix}.
   $$
   The eigenvalues of $B$ are exactly the single number $0$, and $B^k \ne O$ for every integer $k \ge 0$. Hence $B$ is not nilpotent.
3. (Sums and products of nilpotent matrices) Let
   $$
   E = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}, \qquad F = \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}.
   $$
   $E$ and $F$ are nilpotent matrices with index of nilpotency $2$, and $EF \ne FE$. $E + F$ and $EF$ are not nilpotent; indeed $(E + F)^2 = I_2$ and $(EF)^2 = EF \ne O$.
:::

## 직관

대각성분과 그 아래가 모두 $0$인 행렬을 곱할 때마다 $0$이 아닐 수 있는 성분의 자리가 대각선에서 한 칸씩 더 위로 밀려납니다. $n \times n$ 행렬에서는 $n$번 밀려나면 남는 자리가 없으므로 $A^n = O$입니다((1)). 대각성분이 $0$인 조르당 블록 $J_n(0)$이 그 한 경우입니다.

(2)의 $B$는 첫째 좌표에서는 $0$을 곱하고, 둘째·셋째 좌표에서는 [[eigenvalue-examples|고윳값의 예]]의 (1)의 행렬 $J$처럼 평면을 돌립니다. 도는 부분에는 실수 고윳값이 없으므로 $B$의 고윳값은 $0$뿐이지만, 도는 부분은 거듭제곱해도 사라지지 않습니다. 그래서 실수에서는 "고윳값이 $0$뿐"에서 "멱영"으로 넘어갈 수 없습니다. [[jordan-basis-of-nilpotent-map|멱영사상의 조르당 기저]]의 (4)에 의해 멱영인 것은 특성다항식이 $(-1)^3 t^3$인 것과 같으므로 $B$의 특성다항식은 이 꼴이 아니고, [[consequences-of-cayley-hamilton|케일리–해밀턴의 따름정리]]의 (3)의 (i)에 의해 고윳값이 $0$뿐인 $B$는 완전히 인수분해되지 않습니다. 고윳값이 $0$뿐이면서 완전히 인수분해되면 특성다항식이 $(-1)^n t^n$이 되어 멱영입니다.

(3)의 $E$와 $F$는 각각 한 좌표를 다른 좌표로 옮기고 그다음에는 $0$으로 보내지만, 둘을 더하면 두 좌표를 맞바꾸는 행렬이 되어 두 번 적용하면 제자리로 돌아옵니다. 곱 $EF$는 첫째 좌표만 남기고 둘째 좌표를 $0$으로 보내는 행렬이어서 몇 번 적용해도 그대로입니다.

## 증명

:::idea
(1)은 $k$에 대한 귀납으로 $0$이 아닐 수 있는 성분의 자리를 추적한다. (2)는 $e_2$의 거듭제곱 상이 네 벡터 $\pm e_2$, $\pm e_3$ 사이를 돈다는 것과 $J$에 고윳값이 없다는 것을 쓴다. (3)은 직접 계산한다.
:::

:::hint
(1)에서 $(A^{k+1})_{i,l} = \sum_h (A^k)_{i,h}\, a_{h,l}$의 각 항을 $h < i + k$와 $h \ge i + k$로 나누어 보십시오.
:::

:::proof
실수의 계산은 [[real-number-arithmetic|실수의 계산 법칙]]으로, 정수의 순서는 [[prime-number|소수]] 항목의 (Z1)과 [[well-ordering-principle|정렬 원리]] 항목의 (Z5)–(Z7)로 인용한다.

**(1).** $k$에 대한 [[mathematical-induction|수학적 귀납법]](시작점 $0$)을 쓴다. $k = 0$이면 $A^0 = I_n$이고, $l < i$이면 $l \ne i$이므로 [[matrix|행렬]]의 (6)에 의해 $(I_n)_{i,l} = 0$이다. $k$에서 성립한다고 하고 $l < i + k + 1$이라 하자. 거듭제곱의 정의에 의해 $A^{k+1} = A^k A$이고 [[matrix-product|행렬의 곱]]의 (2)에 의해 $(A^{k+1})_{i,l}$은 $h$번째 항이 $(A^k)_{i,h}\, a_{h,l}$인 길이 $n$인 실수의 열의 합이다. $h < i + k$이면 귀납 가정에 의해 $(A^k)_{i,h} = 0$이다. $h \ge i + k$이면 $l < i + k + 1 \le h + 1$이므로 (Z1)에 의해 $l \le h$이고, $A$의 가정에 의해 $a_{h,l} = 0$이다. 어느 경우든 그 항은 (K9)에 의해 $0$이고, [[finite-sum-of-vectors|벡터의 유한 합]]의 (H5)에 의해 합은 $0$이다. 따라서 $k + 1$에서도 성립한다.

$k = n$이면 모든 $i, l \in \{1, \dots, n\}$에서 $i \ge 1$이므로 $l \le n < n + 1 \le i + n$이고, 따라서 $(A^n)_{i,l} = 0$이다. 행렬의 (2)에 의해 $A^n = O$이다. $n$은 자연수이므로 $A$는 멱영이고 멱영지수는 $n$ 이하이다(멱영사상의 정의).

**(2).** [[matrix-vector-product|행렬과 벡터의 곱]]의 (1)로 계산하면 모든 $x = (x_1, x_2, x_3)$에서 $Bx = (0, -x_3, x_2)$이다.

고윳값: $x \ne 0$이고 $Bx = \lambda x$라 하자. 그러면 $0 = \lambda x_1$, $-x_3 = \lambda x_2$, $x_2 = \lambda x_3$이다. [[eigenvalue-examples|고윳값의 예]]의 $J = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$에 대하여 $J(x_2, x_3) = (-x_3, x_2) = \lambda(x_2, x_3)$이다. $(x_2, x_3) \ne (0, 0)$이면 $\lambda$가 $J$의 고윳값이 되어 고윳값의 예의 (1)에 어긋나므로 $x_2 = x_3 = 0$이다. 그러면 $x \ne 0$에서 $x_1 \ne 0$이고, $\lambda x_1 = 0$과 (K10)에 의해 $\lambda = 0$이다. 거꾸로 $Be_1 = 0 = 0e_1$이고 $e_1 \ne 0$이므로 $0$은 $B$의 고윳값이다.

거듭제곱: $Z = \{e_2, e_3, -e_2, -e_3\}$이라 하자. $Be_2 = e_3$, $Be_3 = -e_2$, $B(-e_2) = -e_3$, $B(-e_3) = e_2$이므로 $z \in Z$이면 $Bz \in Z$이다. $k$에 대한 귀납으로 모든 $k \ge 0$에서 $B^k e_2 \in Z$이다. $B^0 e_2 = I_3 e_2 = e_2$이고([[matrix-vector-product|행렬과 벡터의 곱]]의 (3)), 거듭제곱의 (5)의 (ii)에 의해 $B^{k+1} = BB^k$이므로 [[matrix-product|행렬의 곱]]의 (1)에 의해 $B^{k+1} e_2 = B(B^k e_2) \in Z$이다. $Z$의 원소는 모두 $0$이 아니므로 $B^k e_2 \ne 0$이고, $Oe_2 = 0$이므로 $B^k \ne O$이다. 따라서 $B^k = O$인 자연수 $k$가 없고 $B$는 멱영이 아니다.

**(3).** 행렬의 곱의 (2)로 계산하면
$$
\begin{aligned}
&EE = O, \quad FF = O, \\
&EF = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}, \quad FE = \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}
\end{aligned}
$$
이다. 거듭제곱의 (5)의 (ii)에 의해 $E^2 = EE = O$이고 $E^1 = E \ne O$이므로, $E^k = O$인 가장 작은 자연수는 $2$이다. 곧 $E$는 멱영이고 멱영지수는 $2$이다(멱영사상의 정의). $F$도 같다. $EF$와 $FE$는 $(1, 1)$ 성분이 다르므로 $EF \ne FE$이다.

$S = E + F = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$이면 $SS = I_2$이다. $k$에 대한 귀납으로 모든 $k \ge 0$에서 $S^k$는 $I_2$이거나 $S$이다. $S^0 = I_2$이고, $S^k = I_2$이면 $S^{k+1} = S^k S = S$, $S^k = S$이면 $S^{k+1} = SS = I_2$이다([[matrix-product-properties|행렬 곱의 성질]]의 (4)). $I_2$와 $S$는 모두 $O$가 아니므로 $S$는 멱영이 아니다.

$D = EF$이면 $DD = D$이다. $k \ge 1$에 대한 귀납으로 $D^k = D$이다. $D^1 = D$이고 $D^k = D$이면 $D^{k+1} = D^k D = DD = D$이다. $D \ne O$이므로 $D$는 멱영이 아니다. $\blacksquare$
:::

## 예시와 반례

:::example[성분이 모두 0 이 아닌 2 × 2 멱영행렬의 조르당 기저]
$A = \begin{pmatrix} 3 & 9 \\ -1 & -3 \end{pmatrix}$이면 $AA$의 성분은 $3 \cdot 3 + 9 \cdot (-1) = 0$, $3 \cdot 9 + 9 \cdot (-3) = 0$, $(-1) \cdot 3 + (-3)(-1) = 0$, $(-1) \cdot 9 + (-3)(-3) = 0$이므로 $A^2 = O$이고, $A \ne O$이므로 멱영지수는 $2$입니다. 성분이 모두 $0$이 아니어도 멱영일 수 있습니다. $b_2 = e_1$, $b_1 = Ae_1 = (3, -1)$이라 하면 $b_1 \ne 0$, $Ab_1 = A^2 e_1 = 0$, $Ab_2 = b_1$이므로 $b_1, b_2$는 $T_A$의 [[jordan-chain|조르당 사슬]]입니다. 첫 벡터 하나로 된 열은 $b_1 \ne 0$이므로 일차독립이고([[linear-independence|일차독립]]의 (I4)), $\dim \mathbb{R}^2 = 2$([[dimension|유한차원과 차원]]의 (4))이므로 [[independence-of-jordan-chains|조르당 사슬의 일차독립]]의 (2)에 의해 $b_1, b_2$는 $\mathbb{R}^2$의 기저이고, 조르당 사슬의 (6)의 (i)과 [[jordan-block|조르당 블록과 조르당 행렬]]의 (3)의 (i)에 의해 그 기저에서의 행렬은 $J_2(0)$입니다. $Q = \begin{pmatrix} 3 & 1 \\ -1 & 0 \end{pmatrix}$은 열이 그 기저이므로 [[change-of-basis-and-similarity|기저 변환과 닮은 행렬]]의 (7)에 의해 가역이고, $AQ$의 열은 $Ab_1 = 0$, $Ab_2 = (3, -1)$이고 $QJ_2(0)$의 열은 $0$, $Qe_1 = (3, -1)$이어서 $AQ = QJ_2(0)$, 곧 $A = QJ_2(0)Q^{-1}$입니다.
:::

:::example[대각성분 위에만 0 이 아닌 성분이 있는 3 × 3 행렬의 사슬 하나]
$C = \begin{pmatrix} 0 & 2 & -1 \\ 0 & 0 & 3 \\ 0 & 0 & 0 \end{pmatrix}$은 (1)의 꼴이므로 $C^3 = O$입니다. $C^2 = \begin{pmatrix} 0 & 0 & 6 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix} \ne O$이므로 멱영지수는 $3$입니다. $b_3 = e_3$, $b_2 = Ce_3 = (-1, 3, 0)$, $b_1 = Cb_2 = (0 \cdot (-1) + 2 \cdot 3 + (-1) \cdot 0, 0, 0) = (6, 0, 0)$이라 하면 $Cb_1 = 0$이고 $b_1 \ne 0$이므로 $b_1, b_2, b_3$은 길이 $3$인 $T_C$의 사슬이고, 위와 같은 이유로 $\mathbb{R}^3$의 조르당 기저입니다. 그 기저에서의 행렬은 $J_3(0)$입니다. [[jordan-basis-of-nilpotent-map|멱영사상의 조르당 기저]]의 (3)과 맞게, 가장 긴 사슬의 길이 $3$이 멱영지수입니다.
:::

:::counterexample[대각성분이 0 이 아닌 위삼각행렬의 예]
(1)의 가정에서 "대각성분도 $0$"을 빼면 결론이 깨질 수 있습니다. $G = \begin{pmatrix} 2 & 1 \\ 0 & 0 \end{pmatrix}$은 대각선 아래가 $0$이지만 $Ge_1 = 2e_1$이므로 $2$가 $G$의 고윳값이고, [[nilpotent-map|멱영사상]]의 (5)의 (iv)에 의해 $G$는 멱영이 아닙니다. 실제로 [[polynomial-on-eigenvectors-and-invariant-subspaces|고유벡터·불변 부분공간과 다항식]]의 (5)에 의해 모든 $k$에서 $G^k e_1 = 2^k e_1$이고 $2^k \ne 0$([[power-of-a-real-number|실수의 거듭제곱]]의 (3))이므로 $G^k e_1 \ne 0$입니다.
:::

## 확인 질문

:::check[(1)의 꼴인 4 × 4 행렬에서 A² 의 (1, 3) 성분과 (1, 2) 성분은?]
(1)을 $k = 2$에 쓰면 $l < i + 2$인 성분이 $0$이므로 $(1, 2)$ 성분은 $0$입니다. $(1, 3)$ 성분은 $3 \not< 1 + 2$이므로 (1)이 정하지 않고, 계산하면 $a_{1,1}a_{1,3} + a_{1,2}a_{2,3} + a_{1,3}a_{3,3} + a_{1,4}a_{4,3} = a_{1,2}\, a_{2,3}$입니다($a_{1,1} = a_{3,3} = a_{4,3} = 0$).
:::

:::check[(2)의 B 의 세제곱은 무엇인가?]
$Bx = (0, -x_3, x_2)$를 세 번 적용하면 $(0, -x_3, x_2) \to (0, -x_2, -x_3) \to (0, x_3, -x_2)$이므로 $B^3 x = (0, x_3, -x_2)$, 곧 $B^3 = -B$입니다. 실제로 $B^2 x = (0, -x_2, -x_3)$이므로 $B^2$는 첫째 성분을 지우고 나머지 성분의 부호를 바꾸는 행렬입니다.
:::
