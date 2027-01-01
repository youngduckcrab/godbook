---
title: 페론 근의 비교
title_en: Comparison of Perron Roots
aliases: [스펙트럼 반지름의 단조성, 행 합과 페론 근, monotonicity of the spectral radius, row sum bounds for the spectral radius]
kind: theorem
field: linear-algebra
msc: ["15B48", "15A42"]
level: undergrad
summary: 0 이상인 벡터 하나에 비음행렬을 곱해 모든 성분이 c배 이상이 되면 스펙트럼 반지름은 c 이상이고, 모든 성분이 양수인 벡터에서 c배 이하가 되면 c 이하이다. 비음행렬의 성분을 키우면 스펙트럼 반지름은 줄지 않는다. 기약 비음행렬에서는 등호가 성립하는 때를 정확히 말할 수 있어서, 성분 하나만 키워도 페론 근이 커진다. 페론 근은 가장 작은 행 합과 가장 큰 행 합 사이에 있다.
requires: [stochastic-matrix, componentwise-order-on-rn, irreducible-nonnegative-matrix, perron-frobenius-theorem, spectral-radius, order-properties-of-reals, finite-sum-of-reals, mathematical-induction, powers-of-a-matrix-and-spectral-radius, limits-preserve-inequalities, eigenvalue-over-a-field, modulus-of-complex-number, complex-finite-sum, nth-root, induced-matrix-norm, standard-basis]
proof: full
sources:
  - ref: li-schneider-perron-frobenius
    loc: "2절의 Theorem 2.1 (c), p.3, Corollary 2.2 (b), p.4; 5절의 빌란트의 특성화, p.9"
    checked: original
    note: "Theorem 2.1 의 (c)는 기약 비음행렬의 성분 하나를 키우거나 줄이면 스펙트럼 반지름이 그 방향으로 진짜로 변한다는 것이고, 이 항목의 (2)의 (iii)이다. Corollary 2.2 의 (b)가 (1)의 (iii)이며, 출처는 기약 비음행렬의 극한으로 보고 연속성에서 얻는다고 적는다. 이 항목은 겔판트 공식으로 보인다. 5절(p.9)의 'ρ(A) = max{s : Ax ≥ sx, for some x ≥ 0, x ≠ 0}', 그 짝인 최솟값의 꼴과 등호가 페론 벡터에서만 성립한다는 말이 (2)의 (i), (ii)에 해당한다. Theorem 2.1 과 5절의 특성화는 증명 없이 다른 책을 가리켜 적은 것이다."
  - ref: ilyasov-valeev-perron-frobenius
    loc: "1절 Introduction 의 Birkhoff–Varga 정리 d), p.2; Example 1, p.4; Theorem 1.3, p.6"
    checked: original
    note: "d)는 대각선 밖의 성분이 0 이상인 기약 행렬에서 어느 성분이든 커지면 (1.1)의 수가 커진다는 것이다. 비음행렬이면 c)에 의해 그 수가 스펙트럼 반지름이므로 (2)의 (iii)과 같은 내용이다. Theorem 1.3 의 끝은 기약 행렬에 성분이 모두 0 이상인 행렬을 더하면 그 수가 줄지 않고, 모두 0 이하인 행렬을 더하면 늘지 않는다는 것이다. 반례 '성분을 줄여도 스펙트럼 반지름이 그대로인 행렬' 의 A 는 출처가 Example 1 에서 다른 목적으로 쓴 대각행렬과 같다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 경계에서 거짓이던 설명 문장 다섯과 출처의 위치·대응 네 곳을 고쳤다. 지휘자가 진술·증명과 반례를 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
행렬의 $O$, $A \le B$, $A \ge O$는 [[stochastic-matrix|확률벡터와 전이행렬]]의 성분별 순서의 것이고, $\mathbb{R}^n$의 $x \le y$, $x < y$는 [[componentwise-order-on-rn|ℝⁿ 의 성분별 순서]]이다. 비음행렬과 기약 비음행렬은 [[irreducible-nonnegative-matrix|기약 비음행렬과 원시 비음행렬]], 페론 근과 페론 벡터는 [[perron-frobenius-theorem|페론–프로베니우스 정리]], $\operatorname{spr}$은 [[spectral-radius|스펙트럼 반지름]]의 것이다. $n \times n$ 행렬 $A$의 $i$번째 **행 합**은 $i$번째 행의 성분의 합 $a_{i,1} + \cdots + a_{i,n}$이고, $j$번째 **열 합**은 $j$번째 열의 성분의 합이다.

$n$이 자연수이고 $A$, $B$가 $n \times n$ 비음행렬이며 $x \in \mathbb{R}^n$, $c$가 실수라 하자.

1. (비음행렬에서의 비교) $A$가 기약이 아니어도 된다.
   - (i) $x \ge 0$, $x \ne 0$이고 $Ax \ge cx$이면 $\operatorname{spr}(A) \ge c$이다.
   - (ii) $x > 0$이고 $Ax \le cx$이면 $\operatorname{spr}(A) \le c$이다. $x > 0$이고 $Ax < cx$이면 $\operatorname{spr}(A) < c$이다.
   - (iii) $B \le A$이면 $\operatorname{spr}(B) \le \operatorname{spr}(A)$이다.
2. (기약 비음행렬에서의 등호) $A$가 기약이고 $r = \operatorname{spr}(A)$가 그 페론 근이며 $x \ge 0$, $x \ne 0$이라 하자.
   - (i) $Ax \ge cx$이면 $r \ge c$이고, $r = c$인 것은 정확히 $Ax = cx$일 때이다.
   - (ii) $Ax \le cx$이면 $r \le c$이고 $x > 0$이며, $r = c$인 것은 정확히 $Ax = cx$일 때이다.
   - (iii) $B \le A$이면, $\operatorname{spr}(B) = r$인 것은 정확히 $B = A$일 때이다. 곧 $B \le A$이고 $B \ne A$이면 $\operatorname{spr}(B) < r$이다. $B$는 기약이 아니어도 된다.
3. (행 합과 열 합) $A$의 행 합 가운데 가장 작은 수를 $m$, 가장 큰 수를 $M$이라 하면 $m \le \operatorname{spr}(A) \le M$이다. $A$가 기약이면, $\operatorname{spr}(A) = m$인 것과 $\operatorname{spr}(A) = M$인 것은 각각 정확히 $A$의 행 합이 모두 같을 때이다. 행 합을 열 합으로 바꾸어도 성립한다.
4. (대각성분) $0$ 이상인 모든 정수 $k$와 $i \in \{1, \dots, n\}$에서 $(A^k)_{i,i} \le \operatorname{spr}(A)^k$이다.
:::

:::english
For matrices, $O$, $A \le B$ and $A \ge O$ refer to the entrywise order, and for vectors in $\mathbb{R}^n$, $x \le y$ and $x < y$ refer to the componentwise order. Nonnegative and irreducible nonnegative matrices, the Perron root and Perron vectors, and the spectral radius $\operatorname{spr}$ are as in the corresponding items. The $i$-th **row sum** of an $n \times n$ matrix $A$ is the sum $a_{i,1} + \cdots + a_{i,n}$ of the entries of its $i$-th row, and the $j$-th **column sum** is the sum of the entries of its $j$-th column.

Let $n$ be a natural number, let $A$ and $B$ be nonnegative $n \times n$ matrices, let $x \in \mathbb{R}^n$, and let $c$ be a real number.

1. (Comparison for nonnegative matrices) Here $A$ need not be irreducible.
   - (i) If $x \ge 0$, $x \ne 0$ and $Ax \ge cx$, then $\operatorname{spr}(A) \ge c$.
   - (ii) If $x > 0$ and $Ax \le cx$, then $\operatorname{spr}(A) \le c$. If $x > 0$ and $Ax < cx$, then $\operatorname{spr}(A) < c$.
   - (iii) If $B \le A$, then $\operatorname{spr}(B) \le \operatorname{spr}(A)$.
2. (Equality for irreducible matrices) Let $A$ be irreducible with Perron root $r = \operatorname{spr}(A)$, and let $x \ge 0$, $x \ne 0$.
   - (i) If $Ax \ge cx$, then $r \ge c$, and $r = c$ if and only if $Ax = cx$.
   - (ii) If $Ax \le cx$, then $r \le c$ and $x > 0$, and $r = c$ if and only if $Ax = cx$.
   - (iii) If $B \le A$, then $\operatorname{spr}(B) = r$ if and only if $B = A$. That is, $B \le A$ and $B \ne A$ imply $\operatorname{spr}(B) < r$. Here $B$ need not be irreducible.
3. (Row sums and column sums) If $m$ is the smallest and $M$ the largest row sum of $A$, then $m \le \operatorname{spr}(A) \le M$. If $A$ is irreducible, then each of $\operatorname{spr}(A) = m$ and $\operatorname{spr}(A) = M$ holds exactly when all row sums of $A$ are equal. The same is true with column sums in place of row sums.
4. (Diagonal entries) For every integer $k \ge 0$ and every $i \in \{1, \dots, n\}$, we have $(A^k)_{i,i} \le \operatorname{spr}(A)^k$.
:::

## 직관

여러 계좌에 돈을 나눠 넣었더니 한 해 뒤에 모든 계좌가 적어도 $c$배가 되었다고 합시다. 해마다 같은 규칙으로 돈이 불고 옮겨진다면 다음 해에도 모든 계좌가 적어도 $c$배가 되고, 길게 보아 전체가 불어나는 빠르기는 $c$배보다 느릴 수 없습니다. 거꾸로 모든 계좌가 많아야 $c$배라면 전체도 그보다 빠를 수 없습니다. 스펙트럼 반지름은 오래 두었을 때의 빠르기이므로, 벡터 하나에 행렬을 한 번 곱해 본 것만으로 위아래를 가둘 수 있습니다.

아래쪽 어림에는 성분이 $0$인 계좌가 있어도 되지만 위쪽 어림에는 모든 성분이 양수여야 합니다. 빈 계좌에서 빠르게 불어날 수 있는 가능성을 놓치기 때문입니다(첫째 반례). 기약 비음행렬이면 $0$ 이상이고 영벡터가 아니기만 하면 됩니다. $Ax \le cx$에서 모든 성분이 양수라는 것이 저절로 나옵니다((2)의 (ii)).

등호의 조건도 기약성에서 나옵니다. 한 계좌에서라도 여유가 생기면 그 여유가 돌고 돌아 모든 계좌에 미치므로 전체의 빠르기가 진짜로 달라집니다. 기약이 아니면 여유가 생긴 곳이 가장 빠른 부분과 이어져 있지 않을 수 있습니다.

## 증명

:::idea
(1)의 (i)은 부등식을 $k$번 되풀이해 $A^kx \ge c^kx$를 얻고, 스펙트럼 반지름이 $c$보다 작으면 거듭제곱이 작아진다는 것과 견준다. (ii)는 고유벡터의 성분을 $x$의 성분으로 나눈 비율이 가장 큰 번호를 본다. (iii)은 겔판트 공식에서 나온다. 기약이면 모든 성분이 양수인 왼쪽 페론 벡터 $u$와의 내적이 등호의 조건까지 알려 준다.
:::

:::hint
$Ax \ge cx$의 양변에 $A$를 곱하면 $A^2x$와 $c^2x$ 사이에 어떤 부등식이 성립할까요?
:::

:::hint
$z \ge 0$이고 모든 성분이 양수인 $u$에 대하여 $\langle u, z \rangle = 0$이면 $z$는 무엇일까요? $z = Ax - cx$에 써 보세요.
:::

:::proof
"기약 (k)"는 [[irreducible-nonnegative-matrix|기약 비음행렬과 원시 비음행렬]], "페론 (k)"는 [[perron-frobenius-theorem|페론–프로베니우스 정리]], "성분별 (k)"는 [[componentwise-order-on-rn|ℝⁿ 의 성분별 순서]], "스펙트럼 (k)"는 [[spectral-radius|스펙트럼 반지름]]의 번호이다. 실수의 부등식은 [[order-properties-of-reals|실수의 순서의 성질]]로 계산하고, $\sum$은 [[finite-sum-of-reals|실수의 유한 합]]이다.

**(1)의 증명.** (i) $c \le 0$이면 $\operatorname{spr}(A) \ge 0 \ge c$이다. $c > 0$이라 하고 $\operatorname{spr}(A) < c$라 가정하자. $G = c^{-1}A$로 두면 $G \ge O$, $Gx \ge x$이고, 스펙트럼 (1)의 (ii)에 의해 $\operatorname{spr}(G) = c^{-1}\operatorname{spr}(A) < 1$이다. 성분별 (3)의 (i)에 의해 $G^kx \ge x$이면 $G^{k+1}x \ge Gx \ge x$이므로, [[mathematical-induction|수학적 귀납법]]에 의해 모든 $k \ge 0$에서 $G^kx \ge x$이다. $x_j > 0$인 $j$를 잡으면 모든 $k$에서 $(G^kx)_j \ge x_j$이다. 그런데 [[powers-of-a-matrix-and-spectral-radius|스펙트럼 반지름과 행렬의 거듭제곱]]의 (2)에서 (가)일 때 (다)이므로 $(G^kx)_j$는 $0$으로 수렴한다. [[limits-preserve-inequalities|극한과 부등식]]의 (3)에 의해 $0 \ge x_j$가 되어 모순이다.

(ii) $x > 0$, $Ax \le cx$라 하자. $\lambda$를 $|\lambda| = \operatorname{spr}(A)$인 $\iota(A)$의 고윳값이라 하고 $\iota(A)z = \lambda z$, $z \ne 0$인 $z \in \mathbb{C}^n$을 잡는다([[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 (2)). $|z_1|/x_1, \dots, |z_n|/x_n$ 가운데 가장 큰 수를 $t$라 하고 $|z_i| = tx_i$인 $i$를 잡는다. $z \ne 0$이므로 $t > 0$이고, 모든 $j$에서 $|z_j| \le tx_j$이다. [[modulus-of-complex-number|복소수의 절댓값]]의 (3), (5)와 [[complex-finite-sum|복소수의 유한 합]]의 (7)에 의해
$$
\begin{aligned}
|\lambda|\,tx_i &= |\lambda z_i| = \Bigl| \sum_{j=1}^{n} \iota(a_{i,j})\,z_j \Bigr| \\
&\le \sum_{j=1}^{n} a_{i,j}\,|z_j| \\
&\le t\,(Ax)_i \le t\,cx_i
\end{aligned}
$$
이다. $tx_i > 0$으로 나누면 $\operatorname{spr}(A) = |\lambda| \le c$이다. $Ax < cx$이면 마지막 부등식이 $<$이므로 $\operatorname{spr}(A) < c$이다.

(iii) 기약 (2)의 (i)에 의해 모든 자연수 $k$에서 $O \le B^k \le A^k$이다. 성분이 $0$ 이상이므로 최대 행 합에서 $\lVert B^k \rVert_{\mathrm{row}} \le \lVert A^k \rVert_{\mathrm{row}}$이고, [[nth-root|n제곱근]]의 (5)의 (i)에 의해 $k$제곱근 사이에도 같은 부등식이 성립한다. 최대 행 합은 [[induced-matrix-norm|유도 행렬 노름]]의 (3)에 의해 $\mathbb{R}^n$ 위의 노름이 유도하는 행렬 노름이므로, 스펙트럼 반지름과 행렬의 거듭제곱의 (4)(겔판트 공식)에 의해 두 수열은 각각 $\operatorname{spr}(B)$와 $\operatorname{spr}(A)$로 수렴한다. 극한과 부등식의 (1)에 의해 $\operatorname{spr}(B) \le \operatorname{spr}(A)$이다.

**(2)의 증명.** 페론 (1)의 왼쪽 페론 벡터 $u > 0$을 잡는다. 모든 $y \in \mathbb{R}^n$에서 $\langle u, Ay \rangle = r\langle u, y \rangle$이고, 성분별 (5)의 (ii)에 의해 $y \ge 0$, $y \ne 0$이면 $\langle u, y \rangle > 0$이다. 특히 $\langle u, x \rangle > 0$이고
$$
\begin{aligned}
&\langle u, Ax - cx \rangle \\
&\quad = (r - c)\langle u, x \rangle
\end{aligned}
$$
이다. 이 식을 (2)의 내적 등식이라 부른다.

(i) $Ax - cx \ge 0$이므로 내적 등식의 왼쪽은 $0$ 이상이고 $r \ge c$이다. $r = c$이면 내적 등식의 왼쪽이 $0$이므로 $Ax - cx = 0$이다. 거꾸로 $Ax = cx$이면 내적 등식에서 $(r - c)\langle u, x \rangle = 0$이므로 $r = c$이다.

(ii) $cx - Ax \ge 0$이므로 내적 등식에 의해 $(c - r)\langle u, x \rangle \ge 0$이고 $r \le c$이다. $r = c$이면 $cx - Ax = 0$이고, 거꾸로는 (i)과 같다. $x > 0$임을 보인다. $r > 0$이므로 $c > 0$이다. $(I_n + A)x \le (1 + c)x$이고 $I_n + A \ge O$이므로, 성분별 (3)의 (i)을 되풀이해 쓰면 $(I_n + A)^{n-1}x \le (1 + c)^{n-1}x$이다. 기약 (3)의 (iii)과 (2)의 (ii)에 의해 왼쪽의 모든 성분은 양수이다. 따라서 $(1 + c)^{n-1}x > 0$이고 $x > 0$이다.

(iii) $B = A$이면 $\operatorname{spr}(B) = \operatorname{spr}(A) = r$이다. $B \le A$이고 $\operatorname{spr}(B) = r$이라 하자. $|\lambda| = r$인 $\iota(B)$의 고윳값 $\lambda$와 $\iota(B)z = \lambda z$, $z \ne 0$인 $z$를 잡고, $i$번째 값이 $|z_i|$인 $\mathbb{R}^n$의 원소를 $|z|$라 하자. (1)의 (ii)의 증명에서와 같이 복소수의 절댓값과 유한 합의 성질에서 $r|z_i| \le \sum_{j=1}^{n} b_{i,j}|z_j|$이므로
$$
r|z| \le B|z| \le A|z|
$$
이다. 둘째 부등식은 $B \le A$와 $|z| \ge 0$에서 나온다. $|z| \ge 0$, $|z| \ne 0$이므로 (i)에 의해 $A|z| = r|z|$이고, 그러면 $B|z| = A|z|$이다. 페론 (4)에 의해 $|z| > 0$이다. $(A - B)|z| = 0$이고 $A - B \ge O$인데, $A - B$의 어떤 행이 영벡터가 아니라면 그 행과 $|z|$의 내적은 성분별 (5)의 (ii)에 의해 양수이므로 모순이다. 따라서 $B = A$이다. 마지막 문장은 (1)의 (iii)과 함께 나온다.

**(3)의 증명.** 모든 성분이 $1$인 $x \in \mathbb{R}^n$에서 $(Ax)_i$는 $i$번째 행 합이므로 $mx \le Ax \le Mx$이다. $x > 0$이므로 (1)의 (i), (ii)에 의해 $m \le \operatorname{spr}(A) \le M$이다. $A$가 기약이라 하자. $\operatorname{spr}(A) = m$이면 (2)의 (i)에 의해 $Ax = mx$이고, $\operatorname{spr}(A) = M$이면 (2)의 (ii)에 의해 $Ax = Mx$이다. 어느 쪽이든 행 합이 모두 같다. 거꾸로 행 합이 모두 같으면 $m = M$이므로 두 등식이 성립한다. $A$의 열 합은 $A^T$의 행 합이고, $A^T \ge O$이며 스펙트럼 (1)의 (i)에 의해 $\operatorname{spr}(A^T) = \operatorname{spr}(A)$이다. $A$가 기약이면 기약 (4)의 (ii)에 의해 $A^T$도 기약이므로, 앞의 결과를 $A^T$에 쓰면 열 합의 경우가 나온다.

**(4)의 증명.** $C = A^k$으로 두면 $C \ge O$이다. [[standard-basis|표준기저]]의 $e_i$에 대하여 $Ce_i$는 $C$의 $i$번째 열이므로 $i$번째 성분은 $C_{i,i}$이고 나머지 성분은 $0$ 이상이다. 곧 $Ce_i \ge C_{i,i}\,e_i$이다. (1)의 (i)에 의해 $C_{i,i} \le \operatorname{spr}(C)$이고, 스펙트럼 (1)의 (iii)에 의해 $\operatorname{spr}(C) = \operatorname{spr}(A)^k$이다.
:::

## 예시와 반례

:::example[한 번 곱할 때마다 좁아지는 어림]
$A = \begin{pmatrix} 1 & 2 & 0 \\ 0 & 1 & 3 \\ 1 & 0 & 2 \end{pmatrix}$에서는 $a_{1,2}$, $a_{2,3}$, $a_{3,1}$이 양수여서 $1 \to 2 \to 3 \to 1$로 모든 번호를 지나는 닫힌 경로가 있으므로 $A$는 기약입니다. 행 합은 $3$, $4$, $3$이고 모두 같지는 않으므로 (3)에 의해 $3 < r < 4$입니다.

$x = (1, 1, 1)$ 대신 $Ax = (3, 4, 3)$을 쓰면 더 좁힐 수 있습니다. $A(3, 4, 3) = (11, 13, 9)$이고 성분마다의 비율은 $11/3$, $13/4$, $3$입니다. 한 번 더 곱하면 $A(11, 13, 9) = (37, 40, 29)$이고 비율은 $37/11$, $40/13$, $29/9$입니다. 가장 작은 $40/13 > 3.07$과 가장 큰 $37/11 < 3.37$ 사이에 $r$이 있습니다. 실제 값은 약 $3.22$입니다.
:::

:::counterexample[성분에 0 이 있는 벡터로 위에서 가두려 할 때]
$A = \begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}$이고 $x = (1, 0)$이면 $Ax = x \le 1 \cdot x$이지만 $\operatorname{spr}(A) = 2 > 1$입니다. 그래서 (1)의 (ii)에는 $x > 0$이 필요합니다. 이 행렬은 기약이 아니므로 (2)의 (ii)와 어긋나지 않습니다.
:::

:::counterexample[음수 성분이 있는 벡터로 아래에서 가두려 할 때]
$A = \begin{pmatrix} 1 & 2 \\ 3 & 2 \end{pmatrix}$의 스펙트럼 반지름은 $4$입니다. $x = (-1, -1)$이면 $Ax = (-3, -5) \ge (-10, -10) = 10x$이지만 $4 \ge 10$은 거짓입니다. (1)의 (i)에는 $x \ge 0$이 필요합니다.
:::

:::counterexample[성분을 줄여도 스펙트럼 반지름이 그대로인 행렬]
$A = \begin{pmatrix} 2 & 0 \\ 0 & 1 \end{pmatrix}$과 $B = \begin{pmatrix} 2 & 0 \\ 0 & 0 \end{pmatrix}$에서는 $B \le A$, $B \ne A$이지만 두 행렬의 스펙트럼 반지름이 모두 $2$입니다. $A$가 기약이 아니기 때문에 (2)의 (iii)의 결론이 나오지 않습니다.
:::

## 확인 질문

:::check[기약 비음행렬의 성분 하나를 $0.01$만큼 키우면 페론 근은 반드시 커지는가?]
커집니다. 바꾸기 전의 행렬을 $B$, 바꾼 뒤의 행렬을 $A$라 하면 $B \le A$, $B \ne A$입니다. 성분을 키워도 기약이므로([[irreducible-nonnegative-matrix|기약 비음행렬과 원시 비음행렬]]의 (4)의 (iii)) $A$에 (2)의 (iii)을 쓸 수 있고, $\operatorname{spr}(B) < \operatorname{spr}(A)$입니다.
:::

:::check[$x > 0$이고 $Ax < x$인 비음행렬 $A$에서 $A^k$은 영행렬로 수렴하는가?]
수렴합니다. (1)의 (ii)를 $c = 1$로 쓰면 $\operatorname{spr}(A) < 1$이고, [[powers-of-a-matrix-and-spectral-radius|스펙트럼 반지름과 행렬의 거듭제곱]]의 (2)에 의해 $A^k$의 모든 성분이 $0$으로 수렴합니다. $A$가 기약일 필요는 없습니다.
:::
