---
title: 케일리–해밀턴 정리
title_en: Cayley–Hamilton Theorem
aliases: [케일리-해밀턴 정리, 해밀턴–케일리 정리, 특성다항식에 행렬을 대입하면 영행렬, Cayley-Hamilton theorem, a matrix satisfies its characteristic polynomial]
kind: theorem
field: linear-algebra
msc: ["15A18", "15A24"]
level: undergrad
summary: 모든 정사각행렬 A 에 대하여 특성다항식에 A 를 대입한 p_A(A) 가 영행렬이고, 차원이 1 이상인 유한차원 벡터공간 위의 모든 선형사상 T 에 대하여 p_T(T) 가 영사상이라는 것을 수반행렬의 행렬 계수와 망원 합으로 증명한다. 특성다항식에 대응하는 다항식의 배수를 대입해도 영이 된다는 것과 영벡터 하나뿐인 공간의 경우도 밝힌다.
requires: [function, real-number-arithmetic, vector-space, vector-space-basic-properties, matrix, matrix-vector-product, matrix-product, matrix-product-properties, basis, dimension, linear-map, linear-maps-form-a-vector-space, linear-map-examples, matrix-in-bases, determinant, trace, characteristic-polynomial, eigenvalue-iff-root, characteristic-polynomial-2x2, change-of-basis-and-similarity, finite-sums-in-a-ring, polynomial-ring, power-of-linear-map, polynomial-of-linear-map, characteristic-polynomial-as-polynomial, adjugate-of-characteristic-matrix]
proof: full
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "9장 1절 Cayley–Hamilton Theorem, Theorem 1.1, p.253; 같은 절의 A wrong proof, A “continuous” proof, A “standard” proof, pp.253–256"
    checked: original
    note: "출처의 Theorem 1.1(p.253)은 '정사각행렬 A 와 그 특성다항식 p(λ) = det(A − λI) 에 대하여 p(A) = 0' 이고, 이 항목의 (1)과 같은 진술이다. 출처는 스칼라를 복소수로 둘 수 있게 하고 이 항목은 실수에서 진술한다. 출처는 세 증명을 든다. 첫째는 λ 자리에 A 를 넣어 det(A − AI) = det 0 = 0 이라 하는 논증으로 출처가 'A wrong proof' 라 이름 붙인 것이고, 출처는 왼쪽이 행렬이고 오른쪽이 수 0 이라 서로 다른 대상을 비교한다고 설명한다(pp.253–254). 둘째는 대각화 가능한 행렬로 어림하고 극한을 취하는 증명(p.254), 셋째는 6장의 복소 유니터리 삼각화로 위삼각행렬에 대해 보이는 증명(pp.255–256)이다. 이 항목은 셋 가운데 어느 것도 쓰지 않는다. 둘째는 행렬의 극한을, 셋째는 복소수 위의 삼각화를 쓰고, 위삼각행렬로 옮기는 길은 실수에서는 특성다항식이 완전히 인수분해될 때만 된다. 확인 질문 '$p_A(x) = \\det(A - xI_n)$에 $x = A$를 넣어 $p_A(A) = \\det(A - AI_n) = \\det O = 0$이라 하는 논증은 무엇이 틀렸는가?'는 출처의 A wrong proof 와 그 설명과 같은 대상이다."
  - ref: hefferon-linear-algebra
    loc: "5장 Similarity, IV Jordan Form, IV.1 Polynomials of Maps and Matrices, Lemma le:MatSatItsCharPoly 와 증명, src/jc/jc4.tex:389–468; 같은 절의 연습문제 src/jc/jc4.tex:1273–1326, 1569–1576"
    checked: original
    note: "Hefferon 의 5장은 스칼라를 복소수로 둔다. 이 항목은 실수에서 진술한다. 출처의 Lemma le:MatSatItsCharPoly(jc4.tex:389–392)는 '정사각행렬 T 의 특성다항식이 c(x) 이면 c(T) 는 영행렬' 이고 이 항목의 (1)과 같다. 출처가 th:CayHam(jc4.tex:344–358)이라 부르는 정리는 특성다항식의 인수분해에서 최소다항식의 꼴을 읽는 다른 진술이다. 이 항목의 증명은 출처의 증명(jc4.tex:394–463)과 같은 길이다: 수반행렬을 행렬 계수로 쓰고 x^i 의 계수를 비교한 뒤 각 등식에 T 의 거듭제곱을 곱해 더하면 오른쪽이 망원으로 영행렬이 된다. 출처는 adj(C)C 를 쓰고 거듭제곱을 오른쪽에서 곱한다. 이 항목은 A 를 왼쪽에 곱한 등식에 거듭제곱을 왼쪽에서 곱하고, 망원 합을 환의 유한 합의 망원 합 공식으로 적었다. 출처의 증명은 n = 1 을 따로 말하지 않는다. 이 항목은 1 × 1 행렬에 수반행렬이 없어 그 경우를 직접 보였다. 선형사상판 (2)는 출처가 세 보조정리 앞(jc4.tex:361–364)에서 'they apply equally well to maps' 라고 적는 것을 기저에 관한 행렬로 증명한 것이다. 출처의 연습문제(jc4.tex:1273–1280)는 'c(T) = |T − TI| = 0' 이라는 증명이 무엇이 틀렸는지 묻는다. 확인 질문 '$p_A(x) = \\det(A - xI_n)$에 $x = A$를 넣어 $p_A(A) = \\det(A - AI_n) = \\det O = 0$이라 하는 논증은 무엇이 틀렸는가?'는 그 연습문제와 같은 물음이다. 같은 절의 연습문제(jc4.tex:1281–1326)는 2 × 2 행렬에서 이 정리를 직접 계산으로 확인하게 한다. 예시 '고윳값이 2와 3인 2 × 2 행렬'은 그 계산을 수 하나로 한 것과 같은 발상이다. 확인 질문 '가역행렬 $Q$와 $n \\times n$ 행렬 $A$에 대하여 $B = Q^{-1}AQ$이면 $p_A(B)$는 무엇인가?'가 쓰는 '닮은 행렬의 특성다항식은 같다'는 출처의 연습문제(jc4.tex:1569–1576)의 (a)가 보이게 하는 것이다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(케일리–해밀턴의 계수 비교 c_i I = AB_i − B_{i−1} 와 망원 합 통독, n = 1 과 dim V = 0 의 경계). 독립 검토 없음."
added: 2026-11-28
---

:::statement
특성다항식 $p_A$, $p_T$는 [[characteristic-polynomial|특성다항식]]과 [[eigenvalue-iff-root|고윳값과 특성다항식의 근]]의 것이고, 다항함수를 대입한 것 $p_A(A)$, $p_T(T)$와 대응하는 다항식 $\operatorname{ev}_{\mathbb{R}}^{-1}(p_A)$는 [[characteristic-polynomial-as-polynomial|다항식으로 옮긴 특성다항식]]의 것이다. 거듭제곱 $A^k$, $T^k$와 다항식 $f \in \mathbb{R}[X]$를 대입한 것 $f(A)$, $f(T)$는 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]과 [[polynomial-of-linear-map|선형사상과 행렬에 다항식 대입하기]]의 것이고, 나누어떨어짐 $g \mid f$는 [[polynomial-ring|다항식환]]의 것이다. 영행렬은 $O$, 영사상은 $o$이다.

1. (행렬) $n$이 자연수이고 $A$가 $n \times n$ [[matrix|행렬]]이면 $p_A(A) = O$이다. 곧 $0 \le k \le n$에서 $c_k$가 $p_A$의 $t^k$의 계수이면
   $$
   \begin{aligned}
   &c_0 I_n + c_1 A + \cdots + c_n A^n \\
   &\quad = \sum_{k=0}^{n} c_k A^k = O
   \end{aligned}
   $$
   이다.
2. (선형사상) $V$가 유한차원 [[vector-space|벡터공간]]이고 $\dim V = n \ge 1$이며 $T \in L(V, V)$이면 $p_T(T) = o$이다. 곧 $c_k$가 $p_T$의 $t^k$의 계수이면 $\sum_{k=0}^{n} c_k T^k = o$이다.
3. (대응하는 다항식의 배수) (1)의 $A$와 $g \in \mathbb{R}[X]$에 대하여 $\mathbb{R}[X]$에서 $\operatorname{ev}_{\mathbb{R}}^{-1}(p_A) \mid g$이면 $g(A) = O$이다. (2)의 $T$에 대하여 $\operatorname{ev}_{\mathbb{R}}^{-1}(p_T) \mid g$이면 $g(T) = o$이다. 특히 $\bigl(\operatorname{ev}_{\mathbb{R}}^{-1}(p_A)\bigr)(A) = O$이고 $\bigl(\operatorname{ev}_{\mathbb{R}}^{-1}(p_T)\bigr)(T) = o$이다.
4. (영벡터 하나뿐인 공간) $V = \{0_V\}$이면 $p_T$가 정의되지 않으므로 (2)는 이 경우를 말하지 않는다. 이때는 모든 $f \in \mathbb{R}[X]$에서 $f(T) = o$이다. 특히 상수 다항식 $1$을 대입해도 $1(T) = i_V = o$이다.
:::

:::english
The characteristic polynomials $p_A$, $p_T$ are those of the entries on the characteristic polynomial and on eigenvalues and roots of the characteristic polynomial; $p_A(A)$, $p_T(T)$, obtained by substituting into a polynomial function, and the corresponding polynomial $\operatorname{ev}_{\mathbb{R}}^{-1}(p_A)$ are those of the entry on the characteristic polynomial as a formal polynomial. The powers $A^k$, $T^k$ and the evaluations $f(A)$, $f(T)$ of a polynomial $f \in \mathbb{R}[X]$ are those of the entries on powers of linear maps and matrices and on polynomials of linear maps and matrices, and divisibility $g \mid f$ is that of the entry on polynomial rings. The zero matrix is $O$ and the zero map is $o$.

1. (Matrices) If $n$ is a natural number and $A$ is an $n \times n$ matrix, then $p_A(A) = O$. That is, if $c_k$ is the coefficient of $t^k$ in $p_A$ for $0 \le k \le n$, then
   $$
   \begin{aligned}
   &c_0 I_n + c_1 A + \cdots + c_n A^n \\
   &\quad = \sum_{k=0}^{n} c_k A^k = O.
   \end{aligned}
   $$
2. (Linear maps) If $V$ is a finite-dimensional vector space with $\dim V = n \ge 1$ and $T \in L(V, V)$, then $p_T(T) = o$. That is, if $c_k$ is the coefficient of $t^k$ in $p_T$, then $\sum_{k=0}^{n} c_k T^k = o$.
3. (Multiples of the corresponding polynomial) For the $A$ of (1) and $g \in \mathbb{R}[X]$, if $\operatorname{ev}_{\mathbb{R}}^{-1}(p_A) \mid g$ in $\mathbb{R}[X]$, then $g(A) = O$. For the $T$ of (2), if $\operatorname{ev}_{\mathbb{R}}^{-1}(p_T) \mid g$, then $g(T) = o$. In particular $\bigl(\operatorname{ev}_{\mathbb{R}}^{-1}(p_A)\bigr)(A) = O$ and $\bigl(\operatorname{ev}_{\mathbb{R}}^{-1}(p_T)\bigr)(T) = o$.
4. (The space with only the zero vector) If $V = \{0_V\}$, then $p_T$ is not defined, so (2) says nothing about this case. Here $f(T) = o$ for every $f \in \mathbb{R}[X]$; in particular, substituting the constant polynomial $1$ gives $1(T) = i_V = o$.
:::

## 직관

특성다항식 $p_A(x) = \det(A - xI_n)$은 실수 $x$가 고윳값일 때 $0$이 되는 함수입니다. 케일리–해밀턴 정리는 이 함수의 계수를 그대로 가져와 $x$ 대신 행렬 $A$ 자신을 넣으면 영행렬이 된다고 말합니다. 고윳값 $\lambda$마다 $p_A(\lambda) = 0$이라는 것은 고윳값이라는 "수 몇 개"에 대한 말이지만, 이 정리는 $A$ 전체에 대한 말입니다. 그래서 $A$에 고윳값이 하나도 없어도 성립합니다.

증명의 출발점은 수반행렬 공식 $(A - xI_n)\operatorname{adj}(A - xI_n) = p_A(x) I_n$입니다. 수반행렬을 $B_0 + xB_1 + \cdots + x^{n-1} B_{n-1}$로 쓰고 $x$의 거듭제곱마다 비교하면 $c_i I_n = AB_i - B_{i-1}$이라는 등식이 $i = 0, 1, \dots, n$마다 하나씩 나옵니다([[adjugate-of-characteristic-matrix|A − xI 의 수반행렬]]). 이 $i$번째 등식의 왼쪽에 $A^i$를 곱하면 $c_i A^i = A^{i+1}B_i - A^i B_{i-1}$이고, 오른쪽의 두 항은 "다음 등식에서 빼는 것"과 "앞 등식에서 더한 것"이 서로 지워지는 꼴입니다. 계단을 한 칸씩 올라가며 높이 차를 모두 더하면 꼭대기와 바닥의 차만 남는 것과 같습니다. 꼭대기 $A^{n+1}B_n$과 바닥 $A^0 B_{-1}$은 모두 영행렬이므로 합 $\sum c_i A^i$도 영행렬입니다.

이 증명은 실수 위의 $2 \times 2$ 이상인 모든 정사각행렬에 그대로 되고, 특성다항식이 완전히 인수분해되는지, 대각화할 수 있는지를 따지지 않습니다. $1 \times 1$ 행렬에는 수반행렬이 없으므로 따로 보지만, 그 경우 $p_A(A) = a_{1,1} I_1 - A$는 바로 영행렬입니다. 선형사상은 기저를 하나 정해 행렬로 옮기면 됩니다. 영벡터 하나뿐인 공간에서는 특성다항식이 없으므로 정리가 말할 것이 없고, 그 공간에서는 어떤 다항식을 대입해도 영사상입니다.

## 증명

:::idea
$n \ge 2$이면 [[adjugate-of-characteristic-matrix|A − xI 의 수반행렬]]의 (3)의 등식 $c_i I_n = AB_i - B_{i-1}$의 왼쪽에 $A^i$를 곱해 $c_i A^i$를 $A^{i+1}B_i - A^iB_{i-1}$로 쓰고, $i = 0$부터 $n$까지 더하면 망원 합이 되어 $O$가 남는다. $n = 1$은 직접 계산한다. 선형사상은 기저에 관한 행렬로 옮긴다.
:::

:::hint
$H_i = A^i B_{i-1}$($0 \le i \le n + 1$)로 두면 $H_{i+1} - H_i = c_i A^i$이다.
:::

:::hint
선형사상에서는 $[p_T(T)]_{\mathcal{B}} = p_{[T]_{\mathcal{B}}}([T]_{\mathcal{B}})$이고, 행렬이 영행렬이면 그 사상이 영사상이라는 것을 좌표벡터로 보인다.
:::

:::proof
**쓰는 사실.** "옮긴 특성다항식의 (n)"은 [[characteristic-polynomial-as-polynomial|다항식으로 옮긴 특성다항식]]의 (n), "수반행렬의 (n)"은 [[adjugate-of-characteristic-matrix|A − xI 의 수반행렬]]의 (n), "대입의 (n)"은 [[polynomial-of-linear-map|선형사상과 행렬에 다항식 대입하기]]의 (n), "합의 (n)"은 [[finite-sums-in-a-ring|환의 유한 합]]의 (n)이다. 행렬의 계산은 [[matrix-product-properties|행렬 곱의 성질]]의 (1) 결합법칙, (2) 분배법칙, (3) 스칼라, (4) 단위행렬이고, (V…)와 (B…)는 [[vector-space|벡터공간]]의 공리와 [[vector-space-basic-properties|벡터공간의 기본 성질]]을 $M_{n \times n}$에 쓴 것이다. 행렬 $M$에 대하여 (B3)와 행렬 곱의 성질의 (3)에 의해 $MO = M(0\,O) = 0(MO) = O$이다.

**1의 증명.** 옮긴 특성다항식의 (5)의 (iv)에 의해 $p_A(A) = \sum_{k=0}^{n} c_k A^k$이므로 이것이 $O$임을 보이면 된다.

($n = 1$인 경우) 옮긴 특성다항식의 (3)의 (iii)에 의해 $\operatorname{ev}_{\mathbb{R}}^{-1}(p_A) = a_{1,1} - X$이므로 대입의 (6)의 (ii), (iii)에 의해 $p_A(A) = a_{1,1} I_1 - A$이다. $a_{1,1} I_1$과 $A$는 유일한 성분이 모두 $a_{1,1}$인 $1 \times 1$ 행렬이므로([[matrix|행렬]]의 (1), (6)과 [[real-number-arithmetic]]) 행렬의 (2)에 의해 같고, (B12)에 의해 $a_{1,1} I_1 - A = O$이다.

($n \ge 2$인 경우) 수반행렬의 (2)의 $B_0, \dots, B_{n-1}$에 $B_{-1} = O$, $B_n = O$을 덧붙이면 수반행렬의 (3)의 (i)에 의해 $0 \le i \le n$에서 $c_i I_n = AB_i - B_{i-1}$이다. $0 \le i \le n + 1$인 정수 $i$마다 $H_i = A^i B_{i-1}$로 두자($i - 1$은 $-1$부터 $n$까지이므로 $B_{i-1}$이 정해진다). $0 \le i \le n$이면 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 정의 $A^{i+1} = A^i A$와 결합법칙, 분배법칙과 스칼라((B5)로 $-B = (-1)B$), 단위행렬의 성질에 의해
$$
\begin{aligned}
H_{i+1} - H_i &= A^{i+1} B_i - A^i B_{i-1} \\
&= A^i (A B_i) - A^i B_{i-1} \\
&= A^i (A B_i - B_{i-1}) \\
&= A^i (c_i I_n) = c_i A^i
\end{aligned}
$$
이다. 합의 (3)과 (6)의 (vi)(망원 합)을 시작 번호 $0$, 끝 번호 $n$으로 쓰면
$$
\begin{aligned}
\sum_{i=0}^{n} c_i A^i &= \sum_{i=0}^{n} (H_{i+1} - H_i) \\
&= H_{n+1} - H_0 \\
&= A^{n+1} B_n - A^0 B_{-1} \\
&= A^{n+1} O - I_n O \\
&= O - O = O
\end{aligned}
$$
이다. 마지막 줄은 위의 $MO = O$와 (B12)이다.

**2의 증명.** [[dimension|유한차원과 차원]]의 (1)과 (2)에 의해 $V$에는 길이 $n$인 [[basis|기저]] $\mathcal{B}$가 있고, $M = [T]_{\mathcal{B}}$는 [[matrix-in-bases|기저에 관한 선형사상의 행렬]]의 $n \times n$ 행렬이다. 옮긴 특성다항식의 (5)의 (iv)와 이 항목의 (1)에 의해 $[p_T(T)]_{\mathcal{B}} = p_M(M) = O$이다. $v \in V$이면 기저에 관한 선형사상의 행렬의 (3)에 의해 $[p_T(T)v]_{\mathcal{B}} = O[v]_{\mathcal{B}}$이고, [[matrix-vector-product|행렬과 벡터의 곱]]의 (4)와 (B3)에 의해 $O[v]_{\mathcal{B}} = (0\,O)[v]_{\mathcal{B}} = 0(O[v]_{\mathcal{B}}) = 0$이다. 기저에 관한 선형사상의 행렬의 (1)에 의해 $p_T(T)v = 0_V$이다. 모든 $v$에서 그러므로 $p_T(T) = o$이다([[linear-map-examples|영사상]], 함수의 같음). 끝의 식은 옮긴 특성다항식의 (5)의 (iv)의 $p_T(T) = \sum_{k=0}^{n} c_k T^k$이다.

**3의 증명.** $h = \operatorname{ev}_{\mathbb{R}}^{-1}(p_A)$라 하자. 다항함수를 대입한 것의 정의에 의해 $h(A) = p_A(A)$이고, (1)에 의해 이것은 $O$이다. $h \mid g$이면 [[polynomial-ring|다항식환]]의 (6)의 정의에 의해 $g = hq$인 $q \in \mathbb{R}[X]$가 있고, 대입의 (6)의 (iv)에 의해 $g(A) = h(A)\,q(A) = O\,q(A)$이다. 행렬 곱의 성질의 (3)과 (B3)에 의해 $O\,q(A) = (0\,O)q(A) = 0(O\,q(A)) = O$이다. 선형사상은 $h = \operatorname{ev}_{\mathbb{R}}^{-1}(p_T)$에 대하여 같은 정의와 (2)에 의해 $h(T) = p_T(T) = o$이고, 대입의 (4)의 (iii)에 의해 $h \mid g$이면 $g(T) = o$이다. $g = h$이면 [[polynomial-ring|다항식환]]의 (6)의 (i)에 의해 $h \mid h$이다.

**4의 증명.** [[eigenvalue-iff-root|고윳값과 특성다항식의 근]]의 (5)는 $\dim V = 0$인 공간의 선형사상에 특성다항식을 정의하지 않는다. 대입의 (5)의 (iii)에 의해 모든 $f$에서 $f(T) = o = i_V$이고, 대입의 (2)에 의해 $1(T) = \kappa(1)(T) = i_V$이다.
:::

## 예시와 반례

:::example[고윳값이 2와 3인 2 × 2 행렬]
$A = \begin{pmatrix} 1 & -1 \\ 2 & 4 \end{pmatrix}$이라 합시다. [[characteristic-polynomial-2x2|2 × 2 행렬의 특성다항식]]의 (1)에 의해 $\operatorname{tr} A = 5$, $\det A = 1 \cdot 4 - 2 \cdot (-1) = 6$이고 $p_A$의 $t^0$, $t^1$, $t^2$의 계수는 $6$, $-5$, $1$입니다. 모든 실수 $x$에서 $p_A(x) = x^2 - 5x + 6 = (x - 2)(x - 3)$이므로 고윳값은 $2$와 $3$입니다. [[matrix-product|행렬의 곱]]의 (2)로 계산하면
$$
\begin{aligned}
A^2 = AA &= \begin{pmatrix} 1 - 2 & -1 - 4 \\ 2 + 8 & -2 + 16 \end{pmatrix} \\
&= \begin{pmatrix} -1 & -5 \\ 10 & 14 \end{pmatrix}
\end{aligned}
$$
이고
$$
\begin{aligned}
&A^2 - 5A + 6I_2 \\
&\quad = \begin{pmatrix} -1 - 5 + 6 & -5 + 5 + 0 \\ 10 - 10 + 0 & 14 - 20 + 6 \end{pmatrix} \\
&\quad = O
\end{aligned}
$$
입니다. 이것은 (1)이 말하는 $p_A(A) = 6I_2 - 5A + A^2 = O$입니다. 고윳값을 대입한 $p_A(2) = p_A(3) = 0$은 실수에 관한 등식이고, $p_A(A) = O$은 행렬에 관한 등식입니다.
:::

## 확인 질문

:::check[$p_A(x) = \det(A - xI_n)$에 $x = A$를 넣어 $p_A(A) = \det(A - AI_n) = \det O = 0$이라 하는 논증은 무엇이 틀렸는가?]
두 군데가 틀렸습니다. 첫째, $p_A(x) = \det(A - xI_n)$은 실수 $x$에 대한 등식이고 $xI_n$은 실수와 행렬의 스칼라배이므로, $x$ 자리에 행렬을 넣은 $AI_n$은 이 등식이 말하는 대상이 아닙니다. $p_A(A)$의 뜻은 $p_A$에 대응하는 다항식에 $A$를 대입한 것, 곧 $\sum_{k=0}^{n} c_k A^k$입니다. 둘째, $\det O$는 실수 $0$인데 $p_A(A)$는 $n \times n$ 행렬이므로, 이 논증은 행렬이 영행렬이라는 것을 보이지 못합니다. 결론은 참이지만 이 논증으로는 증명되지 않습니다.
:::

:::check[가역행렬 $Q$와 $n \times n$ 행렬 $A$에 대하여 $B = Q^{-1}AQ$이면 $p_A(B)$는 무엇인가?]
영행렬입니다. $A$와 $B$는 닮았으므로 [[eigenvalue-iff-root|고윳값과 특성다항식의 근]]의 (4)에 의해 $p_A = p_B$이고, (1)을 $B$에 쓰면 $p_A(B) = p_B(B) = O$입니다. [[characteristic-polynomial-as-polynomial|다항식으로 옮긴 특성다항식]]의 (5)의 (iii)으로 보아도 $p_A(B) = Q^{-1} p_A(A) Q = Q^{-1} O Q = O$입니다.
:::
