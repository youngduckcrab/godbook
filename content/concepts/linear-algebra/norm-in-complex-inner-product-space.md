---
title: 복소 내적공간의 노름
title_en: Norm in a Complex Inner Product Space
aliases: [복소 노름, 복소 내적공간의 단위벡터, 복소 내적공간의 정규화, 노름의 극화 항등식, 복소 평행사변형 법칙, norm in a complex inner product space, polarization identity for complex norms]
kind: definition
field: linear-algebra
msc: ["15A63"]
level: undergrad
summary: 복소 내적공간의 벡터 x 의 노름 ‖x‖ 는 ⟨x, x⟩ 를 옮겨 준 0 이상의 실수의 제곱근이다. 노름은 0 이상이고 영벡터에서만 0 이며, 복소수 α 에 대해 ‖αx‖ = |α|‖x‖ 이다. 합과 차의 노름의 제곱에는 ⟨x, y⟩ 의 실수부가, x ± iy 의 노름의 제곱에는 허수부가 나오므로, 네 노름으로 내적을 되찾는 극화 항등식이 나온다. 실수판 극화식은 실수부만 준다.
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, square-root-exists, power-of-a-real-number, real-function-space, ring, ring-basic-properties, field, ring-homomorphism, finite-sums-in-a-ring, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, matrix-over-a-ring, standard-inner-product, norm-in-inner-product-space, complex-inner-product-space, standard-complex-inner-product]
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: 5장 1절, 1.2 Inner product and norm in Cn, p.118; 1.3 Inner product spaces 의 마지막 문단, p.119; 1.4 Properties of inner product 의 Lemma 1.9, Lemma 1.10, p.122; 1.5 Norm. Normed spaces 의 첫 문단, p.123; 1절 연습문제 1.3, 1.4, 1.7, pp.124–125; 3절 3.2 의 Remark, p.133; 8절 8.1.2 Decomplexification of an inner product, p.154; 8.3.3 An abstract construction of complex structure, p.158
    checked: original
    note: "출처는 1.3(p.119)에서 내적공간의 노름을 ‖x‖ = √(x, x) 로 정하고, 1.2(p.118)에서 ℂⁿ 의 노름을 ‖z‖² = Σ|z_k|² 로 먼저 적는다. 출처의 근호 안은 복소수 (x, x) 이고, 이 항목은 (x, x) 를 옮겨 준 실수 Re⟨x, x⟩ 의 제곱근으로 정한다. 출처 1.5(p.123)는 이 노름이 동차성 ‖αv‖ = |α|·‖v‖, 삼각부등식, 0 이상, '‖v‖ = 0 인 것은 정확히 v = 0 일 때'를 만족한다고 적는다. 이 항목의 (3)은 ⟨αx, αx⟩ = α\\overline{α}⟨x, x⟩ 로 증명했다. (5)의 처음 두 식은 출처 1절 연습문제 1.4(p.124) ‖x ± y‖² = ‖x‖² + ‖y‖² ± 2 Re(x, y) 와 같다. (6)은 출처 Lemma 1.9(p.122, PDF 그림으로 확인)의 복소판 (x, y) = (1/4) Σ_{α=±1,±i} α‖x + αy‖² 의 네 항을 늘어놓은 것이다. 출처는 이 등식이 직접 계산으로 증명된다며 증명을 독자에게 남긴다. 이 항목은 (5)의 네 식에서 실수부와 허수부를 따로 얻어 합쳤다. (6)의 마지막 문장(실수판 식이 내적을 주는 것은 내적이 실수인 복소수일 때뿐)은 출처 Lemma 1.9 가 실내적공간과 복소 내적공간에 서로 다른 두 식을 적는 것과 관련해, 실수판 식이 복소 내적공간에서 맞는 경우를 이 항목이 진술한 것이다. 출처 8.3.3(p.158, PDF 그림으로 확인)은 복소 내적에서 Im(x, y) 를 Re[−i(x, y)] 와 Re(x, iy) 로 적는다. (5)의 셋째 식의 증명에서 쓴 Re(−ip) = Im p 와 같은 계산이다. (4)의 정규화는 출처 3절 3.2 의 Remark(p.133)가 그람–슈미트로 얻은 벡터 v_k 를 각자의 노름 ‖v_k‖ 로 나누어 'normalizes' 한다고 적는 것과 같다. 직관 절의 'ℂⁿ 을 2n 개의 실수 좌표로 본 유클리드 길이'는 출처 8.1.1–8.1.2(p.154)가 ℂⁿ 을 ℝ^{2n} 과 같은 것으로 보아 ℝ^{2n} 의 표준내적이 ℂⁿ 의 표준내적의 실수부라고 적는 것과 같은 관찰이다. (7)은 출처 Lemma 1.10(p.122)이고 출처는 직접 계산으로 확인된다고 적으며 연습문제 1.7(p.125)로 둔다. 확인 질문 '복소 내적공간에서 $\\lVert x \\rVert = 2$, $\\lVert y \\rVert = 1$, $\\langle x, y \\rangle = 1 - i$이면 $\\lVert x + iy \\rVert^2$은 무엇인가?'는 출처 1절 연습문제 1.3(p.124)이 ‖u‖ = 2, ‖v‖ = 3, (u, v) = 2 + i 에서 ‖u + v‖² 등을 계산하게 하는 것과 같은 발상이다. 예시 'ℂ² 의 벡터의 노름과 정규화'의 계산은 출처 1절 연습문제 1.2 a)(p.124)가 ℂ³ 의 벡터의 ‖x‖², ‖y‖ 를 계산하게 하는 것과 같은 종류의 계산이다."
  - ref: lebl-basic-analysis-2
    loc: 11.8.3절 Orthonormal systems, Remark 11.8.6, p.197
    checked: original
    note: "출처의 Remark 11.8.6(p.197)은 ℂ^d 의 노름의 제곱을 ‖z‖² = ⟨z, z⟩ = Σ|z_n|² 로 적고, 이것이 원점까지의 유클리드 거리(ℝ^{2d} 의 것과 같다)라고 적는다. (8)의 ℂⁿ 의 식과 같다."
status: reviewed
review_note: "2026-11-30 자기 검토와 지휘자 확인(극화 항등식의 출처 주장 대조, 실수판 극화식의 경계). 독립 검토 없음"
added: 2026-11-29
---

:::statement
$V$가 [[complex-inner-product-space|복소 내적공간]]이라 하고, 그 항목의 읽는 약속을 따른다. $x \in V$이면 그 항목의 (4)에 의해 $\langle x, x \rangle = \iota(\operatorname{Re} \langle x, x \rangle)$이고 $0 \le \operatorname{Re} \langle x, x \rangle$이므로, [[square-root-exists|제곱근의 존재]]의 (1)에 의해 제곱근 $\sqrt{\operatorname{Re} \langle x, x \rangle}$가 있다. 이 실수를 $x$의 **노름**(norm)이라 하고
$$
\lVert x \rVert = \sqrt{\operatorname{Re} \langle x, x \rangle}
$$
로 쓴다. 노름이 $1$인 벡터, 곧 $\lVert u \rVert = 1$인 $u \in V$를 **단위벡터**(unit vector)라 한다. 막대 두 개의 기호는 [[norm-in-inner-product-space|내적공간의 노름]]의 실내적공간의 노름과 같은 글자이지만, 막대 안이 복소 내적공간의 원소이면 이 항목의 뜻이다. 아래에서 $x$, $y$는 $V$의 임의의 원소, $\alpha$는 임의의 복소수, $c$는 임의의 실수이고, $|\alpha|$는 [[modulus-of-complex-number|복소수의 절댓값]], $|c|$는 [[absolute-value|실수의 절댓값]]이다. $\lVert x \rVert^2$은 실수 $\lVert x \rVert$의 [[power-of-a-real-number|거듭제곱]]이다.

1. (0 이상과 영벡터) $0 \le \lVert x \rVert$이다. $\lVert x \rVert = 0$인 것은 정확히 $x = 0_V$일 때이다. $x \ne 0_V$이면 $0 < \lVert x \rVert$이다.
2. (제곱과 비교) $\langle x, x \rangle = \lVert x \rVert^2$, 곧 $\langle x, x \rangle = \iota(\lVert x \rVert^2)$이고 $\operatorname{Re} \langle x, x \rangle = \lVert x \rVert^2$이다. $0 \le c$이면, $\lVert x \rVert = c$인 것은 정확히 $\langle x, x \rangle = c^2$일 때이다. $\lVert x \rVert \le \lVert y \rVert$인 것은 정확히 $\operatorname{Re} \langle x, x \rangle \le \operatorname{Re} \langle y, y \rangle$일 때이고, $\lVert x \rVert < \lVert y \rVert$인 것은 정확히 $\operatorname{Re} \langle x, x \rangle < \operatorname{Re} \langle y, y \rangle$일 때이며, $\lVert x \rVert = \lVert y \rVert$인 것은 정확히 $\langle x, x \rangle = \langle y, y \rangle$일 때이다. $W$가 $V$의 부분공간이고 $x \in W$이면, 복소 내적공간의 (5)의 내적으로 잰 $W$에서의 $x$의 노름은 $V$에서의 $\lVert x \rVert$와 같다.
3. (동차성) $\lVert \alpha x \rVert = |\alpha| \lVert x \rVert$이다. 특히 $|\alpha| = 1$이면 $\lVert \alpha x \rVert = \lVert x \rVert$이고, $\lVert -x \rVert = \lVert ix \rVert = \lVert x \rVert$, $\lVert x - y \rVert = \lVert y - x \rVert$이다. 또 $\lVert c x \rVert = |c| \lVert x \rVert$이다(왼쪽의 $cx$는 $\iota(c)x$이다).
4. (단위벡터와 정규화) $u \in V$가 단위벡터인 것은 정확히 $\langle u, u \rangle = 1$일 때이다. $0_V$는 단위벡터가 아니다. $x \ne 0_V$이면 $\lVert x \rVert^{-1} x$, 곧 $\iota(\lVert x \rVert^{-1}) x$는 단위벡터이고 $x = \lVert x \rVert \bigl(\lVert x \rVert^{-1} x\bigr)$이다. $\lVert x \rVert^{-1} x$를 $x$를 **정규화**(normalization)한 벡터라 한다. $u$가 단위벡터이고 $|\alpha| = 1$이면 $\alpha u$도 단위벡터이다.
5. (합과 차의 노름) 다음 네 등식은 실수 사이의 등식이다.
   $$
   \begin{aligned}
   \lVert x + y \rVert^2 &= \lVert x \rVert^2 + \lVert y \rVert^2 \\
   &\qquad + 2 \operatorname{Re} \langle x, y \rangle, \\
   \lVert x - y \rVert^2 &= \lVert x \rVert^2 + \lVert y \rVert^2 \\
   &\qquad - 2 \operatorname{Re} \langle x, y \rangle, \\
   \lVert x + iy \rVert^2 &= \lVert x \rVert^2 + \lVert y \rVert^2 \\
   &\qquad + 2 \operatorname{Im} \langle x, y \rangle, \\
   \lVert x - iy \rVert^2 &= \lVert x \rVert^2 + \lVert y \rVert^2 \\
   &\qquad - 2 \operatorname{Im} \langle x, y \rangle.
   \end{aligned}
   $$
6. (극화 항등식) $\operatorname{Re} \langle x, y \rangle = 4^{-1}\bigl(\lVert x + y \rVert^2 - \lVert x - y \rVert^2\bigr)$이고 $\operatorname{Im} \langle x, y \rangle = 4^{-1}\bigl(\lVert x + iy \rVert^2 - \lVert x - iy \rVert^2\bigr)$이다. 따라서
   $$
   \begin{aligned}
   4 \langle x, y \rangle = {}&\lVert x + y \rVert^2 - \lVert x - y \rVert^2 \\
   &+ i \lVert x + iy \rVert^2 \\
   &- i \lVert x - iy \rVert^2
   \end{aligned}
   $$
   이다(오른쪽의 실수는 $\iota$로 옮긴 것이다). 실내적공간의 극화 항등식([[norm-in-inner-product-space|내적공간의 노름]]의 (6))과 같은 꼴의 등식 $\langle x, y \rangle = 4^{-1}\bigl(\lVert x + y \rVert^2 - \lVert x - y \rVert^2\bigr)$이 성립하는 것은 정확히 $\langle x, y \rangle$가 실수인 복소수일 때이다.
7. (평행사변형 법칙) $\lVert x + y \rVert^2 + \lVert x - y \rVert^2 = 2\bigl(\lVert x \rVert^2 + \lVert y \rVert^2\bigr)$이다.
8. ($\mathbb{C}$와 $\mathbb{C}^n$) [[standard-complex-inner-product|ℂⁿ 의 표준내적]]의 (4)의 복소 내적공간 $\mathbb{C}$에서 모든 복소수 $z$의 노름은 $|z|$이다. $n$이 자연수이고 $\mathbb{C}^n$에 표준내적을 주면
   $$
   \lVert z \rVert = \sqrt{\sum_{k=1}^{n} |z_k|^2}
   $$
   이고(근호 안은 환 $\mathbb{R}$에서의 실수의 합), 표준기저의 $e_k$는 모두 단위벡터이다. (실수의 경우) $x \in \mathbb{R}^n$이면 $\lVert \iota(x) \rVert = \lVert x \rVert$이다. $\iota(x)$는 [[matrix-over-a-ring|환 위의 행렬]]의 (8)의 복소수로 옮긴 열이다. 오른쪽은 [[standard-inner-product|ℝⁿ 의 표준내적]]으로 잰 [[norm-in-inner-product-space|내적공간의 노름]]이다.
:::

:::english
Let $V$ be a complex inner product space, and follow the reading convention of that entry. If $x \in V$, then by item (4) of that entry $\langle x, x \rangle = \iota(\operatorname{Re} \langle x, x \rangle)$ and $0 \le \operatorname{Re} \langle x, x \rangle$, so by item (1) of the entry on the existence of square roots the square root $\sqrt{\operatorname{Re} \langle x, x \rangle}$ exists. This real number is called the **norm** of $x$ and is written
$$
\lVert x \rVert = \sqrt{\operatorname{Re} \langle x, x \rangle}.
$$
A vector of norm $1$, that is, $u \in V$ with $\lVert u \rVert = 1$, is called a **unit vector**. The double bars are the same symbol as the norm in a real inner product space in the entry on norms, but when the element inside is an element of a complex inner product space they have the meaning of this entry. Below, $x$, $y$ are arbitrary elements of $V$, $\alpha$ is an arbitrary complex number, $c$ is an arbitrary real number, $|\alpha|$ is the modulus of a complex number and $|c|$ is the absolute value of a real number. $\lVert x \rVert^2$ is a power of the real number $\lVert x \rVert$.

1. (Non-negativity and the zero vector) $0 \le \lVert x \rVert$. $\lVert x \rVert = 0$ exactly when $x = 0_V$. If $x \ne 0_V$, then $0 < \lVert x \rVert$.
2. (Squares and comparison) $\langle x, x \rangle = \lVert x \rVert^2$, that is, $\langle x, x \rangle = \iota(\lVert x \rVert^2)$, and $\operatorname{Re} \langle x, x \rangle = \lVert x \rVert^2$. If $0 \le c$, then $\lVert x \rVert = c$ exactly when $\langle x, x \rangle = c^2$. $\lVert x \rVert \le \lVert y \rVert$ exactly when $\operatorname{Re} \langle x, x \rangle \le \operatorname{Re} \langle y, y \rangle$, $\lVert x \rVert < \lVert y \rVert$ exactly when $\operatorname{Re} \langle x, x \rangle < \operatorname{Re} \langle y, y \rangle$, and $\lVert x \rVert = \lVert y \rVert$ exactly when $\langle x, x \rangle = \langle y, y \rangle$. If $W$ is a subspace of $V$ and $x \in W$, then the norm of $x$ in $W$, measured with the inner product of item (5) of the entry on complex inner products, equals $\lVert x \rVert$ in $V$.
3. (Homogeneity) $\lVert \alpha x \rVert = |\alpha| \lVert x \rVert$. In particular, if $|\alpha| = 1$ then $\lVert \alpha x \rVert = \lVert x \rVert$, and $\lVert -x \rVert = \lVert ix \rVert = \lVert x \rVert$, $\lVert x - y \rVert = \lVert y - x \rVert$. Moreover $\lVert c x \rVert = |c| \lVert x \rVert$ (where $cx$ on the left is $\iota(c)x$).
4. (Unit vectors and normalization) $u \in V$ is a unit vector exactly when $\langle u, u \rangle = 1$. $0_V$ is not a unit vector. If $x \ne 0_V$, then $\lVert x \rVert^{-1} x$, that is, $\iota(\lVert x \rVert^{-1}) x$, is a unit vector and $x = \lVert x \rVert \bigl(\lVert x \rVert^{-1} x\bigr)$. We call $\lVert x \rVert^{-1} x$ the **normalization** of $x$. If $u$ is a unit vector and $|\alpha| = 1$, then $\alpha u$ is also a unit vector.
5. (Norms of sums and differences) The following four equalities are equalities between real numbers.
   $$
   \begin{aligned}
   \lVert x + y \rVert^2 &= \lVert x \rVert^2 + \lVert y \rVert^2 \\
   &\qquad + 2 \operatorname{Re} \langle x, y \rangle, \\
   \lVert x - y \rVert^2 &= \lVert x \rVert^2 + \lVert y \rVert^2 \\
   &\qquad - 2 \operatorname{Re} \langle x, y \rangle, \\
   \lVert x + iy \rVert^2 &= \lVert x \rVert^2 + \lVert y \rVert^2 \\
   &\qquad + 2 \operatorname{Im} \langle x, y \rangle, \\
   \lVert x - iy \rVert^2 &= \lVert x \rVert^2 + \lVert y \rVert^2 \\
   &\qquad - 2 \operatorname{Im} \langle x, y \rangle.
   \end{aligned}
   $$
6. (Polarization identity) $\operatorname{Re} \langle x, y \rangle = 4^{-1}\bigl(\lVert x + y \rVert^2 - \lVert x - y \rVert^2\bigr)$ and $\operatorname{Im} \langle x, y \rangle = 4^{-1}\bigl(\lVert x + iy \rVert^2 - \lVert x - iy \rVert^2\bigr)$. Hence
   $$
   \begin{aligned}
   4 \langle x, y \rangle = {}&\lVert x + y \rVert^2 - \lVert x - y \rVert^2 \\
   &+ i \lVert x + iy \rVert^2 \\
   &- i \lVert x - iy \rVert^2
   \end{aligned}
   $$
   (the real numbers on the right are carried over by $\iota$). The equality $\langle x, y \rangle = 4^{-1}\bigl(\lVert x + y \rVert^2 - \lVert x - y \rVert^2\bigr)$, of the same form as the polarization identity in a real inner product space (item (6) of the entry on norms), holds exactly when $\langle x, y \rangle$ is a real complex number.
7. (Parallelogram law) $\lVert x + y \rVert^2 + \lVert x - y \rVert^2 = 2\bigl(\lVert x \rVert^2 + \lVert y \rVert^2\bigr)$.
8. ($\mathbb{C}$ and $\mathbb{C}^n$) In the complex inner product space $\mathbb{C}$ of item (4) of the entry on the standard inner product on $\mathbb{C}^n$, the norm of every complex number $z$ is $|z|$. If $n$ is a natural number and $\mathbb{C}^n$ carries the standard inner product, then
   $$
   \lVert z \rVert = \sqrt{\sum_{k=1}^{n} |z_k|^2}
   $$
   (the sum under the root is a sum of real numbers in the ring $\mathbb{R}$), and every $e_k$ of the standard basis is a unit vector. (The real case) If $x \in \mathbb{R}^n$, then $\lVert \iota(x) \rVert = \lVert x \rVert$; here $\iota(x)$ is the sequence carried to the complex numbers of item (8) of the entry on matrices over a ring, and the right side is the norm of the entry on norms measured with the standard inner product on $\mathbb{R}^n$.
:::

## 직관

[[complex-inner-product-space|복소 내적]]에서 자기 자신과의 값 $\langle x, x \rangle$는 $0$ 이상인 실수를 $\iota$로 옮긴 복소수입니다. 노름은 그 실수의 제곱근, 곧 벡터의 길이입니다. $\mathbb{C}^n$에서는 성분의 절댓값의 제곱의 합의 제곱근((8))이어서, $\mathbb{C}^n$을 $2n$개의 실수 좌표로 본 유클리드 길이와 같습니다.

(1)–(4)는 실내적공간의 노름과 같은 꼴입니다. 다른 점은 스칼라가 복소수라는 것입니다. 벡터를 $\alpha$배 하면 길이는 복소수의 절댓값 $|\alpha|$배가 됩니다((3)). 그래서 $i$를 곱해도 길이는 그대로이고, 단위벡터에 절댓값이 $1$인 복소수를 곱해도 단위벡터입니다. 실수의 경우 단위벡터에 곱해 단위벡터를 남기는 실수는 $1$과 $-1$ 둘뿐이지만, 복소수에서는 $i$, $-i$, $3 \cdot 5^{-1} + 4 \cdot 5^{-1}\, i$처럼 여럿입니다.

(5)에서 실수판과 달라지는 곳이 드러납니다. 합의 노름의 제곱을 펼치면 가운데 항은 $\langle x, y \rangle + \langle y, x \rangle$이고, 켤레대칭 때문에 이것은 $\langle x, y \rangle$ 자체가 아니라 그 실수부의 $2$배입니다. 그래서 $x + y$와 $x - y$의 노름만으로는 내적의 실수부밖에 알 수 없고, 허수부를 알려면 $x + iy$와 $x - iy$의 노름이 더 필요합니다. 네 노름을 함께 쓴 것이 (6)의 극화 항등식입니다. 실수판 식 $4^{-1}(\lVert x + y \rVert^2 - \lVert x - y \rVert^2)$은 내적이 실수인 복소수일 때만 내적과 같습니다(아래 반례). 평행사변형 법칙 (7)은 가운데 항이 서로 지워지므로 실수판과 같은 꼴입니다.

## 성질의 증명

:::proof
아래에서 (K1)–(K12)는 [[real-number-arithmetic|실수의 계산 법칙]], "순서의 ($n$)"은 [[order-properties-of-reals|실수의 순서의 성질]], "제곱근의 ($n$)"은 [[square-root-exists|제곱근의 존재]], "절댓값의 ($n$)"은 [[modulus-of-complex-number|복소수의 절댓값]], "실수의 절댓값의 ($n$)"은 [[absolute-value|절댓값]], "켤레의 ($n$)"은 [[complex-conjugate|켤레복소수]], "복소수체의 ($n$)"은 [[complex-field|복소수체]], "내적의 ($n$)"은 [[complex-inner-product-space|복소 내적과 복소 내적공간]]의 번호이다. 복소수체의 (1)에 의해 $\mathbb{C}$는 [[field|체]]이므로 복소수끼리의 계산에 가환환의 법칙과 [[ring-basic-properties|환의 기본 성질]]을 쓴다. 복소수체의 (2)에 의해 $\iota$는 단사인 [[ring-homomorphism|환 준동형]]이고 $\iota(0) = 0$, $\iota(1) = 1$, $\iota(-a) = -\iota(a)$, $\iota(a - b) = \iota(a) - \iota(b)$이다. [[power-of-a-real-number|실수의 거듭제곱]]의 (1)에 의해 실수 $a$에서 $a^2 = aa$이다. 각 $x$에서 $r_x = \operatorname{Re} \langle x, x \rangle$로 두면 내적의 (4)에 의해 $\langle x, x \rangle = \iota(r_x)$, $0 \le r_x$이고, 정의에 의해 $\lVert x \rVert = \sqrt{r_x}$, 곧 제곱근의 (1)에 의해 $0 \le \lVert x \rVert$이고 $\lVert x \rVert \lVert x \rVert = r_x$이다.

**(1)의 증명.** $0 \le \lVert x \rVert$는 위에서 보았다. $\lVert x \rVert = 0$이면 $r_x = 0 \cdot 0 = 0$이다((K9)). 거꾸로 $r_x = 0$이면 $s = 0$이 $ss = 0$이고 $0 \le s$를 만족하므로(순서의 (1)의 (iv)) 제곱근의 (1)의 유일성에 의해 $\lVert x \rVert = 0$이다. 따라서 $\lVert x \rVert = 0$인 것은 정확히 $r_x = 0$일 때, 곧 ($\iota$가 단사이고 $\iota(0) = 0$이므로) 정확히 $\langle x, x \rangle = 0$일 때이고, 내적의 (4)에 의해 정확히 $x = 0_V$일 때이다. $x \ne 0_V$이면 $\lVert x \rVert \ne 0$이고 $0 \le \lVert x \rVert$이므로 $0 < \lVert x \rVert$이다.

**(2)의 증명.** 위에서 $\lVert x \rVert^2 = \lVert x \rVert \lVert x \rVert = r_x = \operatorname{Re} \langle x, x \rangle$이고 $\langle x, x \rangle = \iota(r_x) = \iota(\lVert x \rVert^2)$이다. $0 \le c$라 하자. $\lVert x \rVert = c$이면 $\langle x, x \rangle = \iota(c^2)$이다. 거꾸로 $\langle x, x \rangle = \iota(c^2)$이면 $\iota(r_x) = \iota(cc)$이고 $\iota$가 단사이므로 $r_x = cc$이며, $c$는 $cc = r_x$이고 $0 \le c$인 실수이므로 제곱근의 (1)의 유일성에 의해 $c = \lVert x \rVert$이다.

$a = \lVert x \rVert$, $b = \lVert y \rVert$로 두면 $0 \le a$, $0 \le b$이고 $aa = r_x$, $bb = r_y$이다. 순서의 (7)의 (ii)와 (iii)에 의해 $a \le b$인 것은 정확히 $aa \le bb$일 때이고, (7)의 (i)과 (iii)에 의해 $a < b$인 것은 정확히 $aa < bb$일 때이다. $a = b$이면 $aa = bb$이고, 거꾸로 $aa = bb$이면 (7)의 (iv)에 의해 $a = b$이다. 또 $r_x = r_y$인 것은 $\iota$가 단사이므로 정확히 $\iota(r_x) = \iota(r_y)$, 곧 $\langle x, x \rangle = \langle y, y \rangle$일 때이다.

$W$의 내적은 $(x, x)$에서 값 $\langle x, x \rangle$를 갖는다(내적의 (5)). 따라서 $W$에서의 노름도 $\sqrt{r_x} = \lVert x \rVert$이다.

**(3)의 증명.** 내적의 (1)에 의해 $\langle \alpha x, \alpha x \rangle = \alpha \langle x, \alpha x \rangle = \alpha(\overline{\alpha} \langle x, x \rangle) = (\alpha \overline{\alpha}) \langle x, x \rangle$이고, 절댓값의 (2)와 이 항목의 (2)에 의해 이것은 $\iota(|\alpha|^2)\,\iota(\lVert x \rVert^2) = \iota(|\alpha|^2 \lVert x \rVert^2)$이다. $c' = |\alpha| \lVert x \rVert$로 두자. 절댓값의 (1)과 이 항목의 (1)에 의해 $0 \le |\alpha|$, $0 \le \lVert x \rVert$이므로 순서의 (4)의 (iv)에 의해 $0 \le c'$이다. (K1), (K2)에 의해 $c'c' = (|\alpha||\alpha|)(\lVert x \rVert \lVert x \rVert) = |\alpha|^2 \lVert x \rVert^2$이므로 $\langle \alpha x, \alpha x \rangle = \iota(c'^2)$이고, (2)에 의해 $\lVert \alpha x \rVert = c'$이다.

$|\alpha| = 1$이면 (K4)에 의해 $\lVert \alpha x \rVert = 1 \cdot \lVert x \rVert = \lVert x \rVert$이다. 절댓값의 (5)에 의해 $|i| = 1$이고 $|-1| = |\iota(-1)|$은 실수의 절댓값 $|-1|$과 같으며, 실수의 절댓값의 (3)과 (1)에 의해 그것은 $|1| = 1$이다. [[vector-space-over-a-field|체 위의 벡터공간]]의 (1)의 (iii)에 의해 $-x = (-1)x$이므로 $\lVert -x \rVert = \lVert x \rVert$이고, $\lVert ix \rVert = \lVert x \rVert$이다. 군 $(V, +)$에서 $-(x - y) = y - x$이므로 $\lVert y - x \rVert = \lVert -(x - y) \rVert = \lVert x - y \rVert$이다. 마지막으로 절댓값의 (5)에 의해 $|\iota(c)| = |c|$이므로 $\lVert \iota(c) x \rVert = |c| \lVert x \rVert$이다.

**(4)의 증명.** 순서의 (5)의 (ii)에 의해 $0 \le 1$이고 (K4)에 의해 $1 \cdot 1 = 1$이며 $\iota(1) = 1$이다. (2)를 $c = 1$에 쓰면 $\lVert u \rVert = 1$인 것은 정확히 $\langle u, u \rangle = 1$일 때이다. (1)에 의해 $\lVert 0_V \rVert = 0 \ne 1$((K7))이므로 $0_V$는 단위벡터가 아니다. $x \ne 0_V$라 하고 $c = \lVert x \rVert$로 두자. (1)에 의해 $0 < c$이고 순서의 (6)의 (i)에 의해 $0 < c^{-1}$이므로, 실수의 절댓값의 (1)에 의해 $|c^{-1}| = c^{-1}$이다. (3)의 마지막 문장에 의해 $\lVert \iota(c^{-1}) x \rVert = c^{-1} c = 1$이다((K1), (K8)). 또 스칼라배의 조건 (i)과 (iv)에 의해 $\iota(c)(\iota(c^{-1}) x) = (\iota(c)\iota(c^{-1})) x = \iota(c c^{-1}) x = \iota(1) x = 1x = x$이다. $u$가 단위벡터이고 $|\alpha| = 1$이면 (3)에 의해 $\lVert \alpha u \rVert = 1 \cdot 1 = 1$이다.

**(5)의 증명.** $a = \lVert x \rVert^2$, $b = \lVert y \rVert^2$, $p = \langle x, y \rangle$로 두자. 내적의 (1)을 두 자리에 쓰고 덧셈의 결합법칙·교환법칙을 쓰면
$$
\begin{aligned}
&\langle x + y, x + y \rangle \\
&\quad = \langle x, x \rangle + \langle y, y \rangle \\
&\qquad + \bigl(\langle x, y \rangle + \langle y, x \rangle\bigr)
\end{aligned}
$$
이고, (2)와 내적의 (4)에 의해 오른쪽은 $\iota(a) + \iota(b) + \iota(2 \operatorname{Re} p) = \iota(a + b + 2 \operatorname{Re} p)$이다. 왼쪽은 (2)에 의해 $\iota(\lVert x + y \rVert^2)$이므로 $\iota$가 단사라는 것에서 첫 등식이 나온다.

첫 등식을 $x$와 $-y$에 쓴다. 내적의 (2)에 의해 $\langle x, -y \rangle = -p$이고, 복소수체의 (1)에 의해 $\operatorname{Re}(-p) = -\operatorname{Re} p$이며, (3)에 의해 $\lVert -y \rVert^2 = b$이다. $x + (-y) = x - y$이고 (K12)의 (ii)에 의해 $2(-\operatorname{Re} p) = -(2 \operatorname{Re} p)$이므로 둘째 등식이 나온다.

첫 등식을 $x$와 $iy$에 쓴다. 내적의 (1)과 켤레의 (1)의 $\overline{0 + 1i} = 0 - 1i$에 의해 $\langle x, iy \rangle = \overline{i}\, p = -ip$이다. $p = (s, t)$로 두면 [[complex-number|복소수]]의 곱셈의 정의에 의해 $-ip = (0, -1)(s, t) = (0 \cdot s - (-1)t,\ 0 \cdot t + (-1)s) = (t, -s)$이므로 $\operatorname{Re}(-ip) = t = \operatorname{Im} p$이다((K9), (K12)). (3)에 의해 $\lVert iy \rVert^2 = b$이므로 셋째 등식이 나온다. 넷째 등식은 셋째 등식을 $x$와 $-y$에 쓴 것이다: 체 위의 벡터공간의 (1)의 (iii)에 의해 $i(-y) = -(iy)$이므로 $x + i(-y) = x - iy$이고, $\langle x, -y \rangle = -p$의 허수부는 복소수체의 (1)에 의해 $-\operatorname{Im} p$이며, $\lVert -y \rVert^2 = b$이다.

**(6)의 증명.** (5)의 첫 두 식을 빼면, (K1), (K2), (K12)로 항을 모아 $\lVert x + y \rVert^2 - \lVert x - y \rVert^2 = 2 \operatorname{Re} p + 2 \operatorname{Re} p = 4 \operatorname{Re} p$이다((K12)의 (i)과 (K7)의 $2 + 2 = 4$). (K7)에 의해 $4 \ne 0$이므로 (K8)과 (K2)에 의해 $\operatorname{Re} p = 4^{-1}(\lVert x + y \rVert^2 - \lVert x - y \rVert^2)$이다. (5)의 뒤 두 식에서 같은 계산으로 $\operatorname{Im} p = 4^{-1}(\lVert x + iy \rVert^2 - \lVert x - iy \rVert^2)$이다.

[[complex-field|복소수체]]의 (4)에 의해 $p = \iota(\operatorname{Re} p) + \iota(\operatorname{Im} p) i$이다. 양변에 $4 = \iota(4)$를 곱하고 $\iota$가 환 준동형이라는 것과 분배법칙을 쓰면
$$
\begin{aligned}
4p &= \iota(4 \operatorname{Re} p) + \iota(4 \operatorname{Im} p)\, i \\
&= \bigl(\iota(A) - \iota(B)\bigr) \\
&\qquad + \bigl(\iota(C) - \iota(D)\bigr) i
\end{aligned}
$$
이다. 여기서 $A$, $B$, $C$, $D$는 차례로 $\lVert x + y \rVert^2$, $\lVert x - y \rVert^2$, $\lVert x + iy \rVert^2$, $\lVert x - iy \rVert^2$이고, $4 \operatorname{Re} p = A - B$, $4 \operatorname{Im} p = C - D$는 앞 문단의 등식에 $4$를 곱한 것이다((K2), (K8), (K4)). 분배법칙과 곱셈의 교환법칙으로 펼치면 읽는 약속대로 쓴 식 $4p = A - B + iC - iD$이다.

마지막 문장: $q = 4^{-1}(A - B)$로 두면 앞에서 $q = \operatorname{Re} p$이다. $p = \iota(q)$이면 $p$는 실수인 복소수이다. 거꾸로 $p$가 실수인 복소수이면 $\operatorname{Im} p = 0$이고 [[complex-field|복소수체]]의 (2)의 (iii)에 의해 $p = \iota(\operatorname{Re} p) = \iota(q)$이다.

**(7)의 증명.** (5)의 첫 두 식을 더하면 (K1), (K2), (K12)로 항을 모아 $(a + b + 2 \operatorname{Re} p) + (a + b - 2 \operatorname{Re} p) = (a + b) + (a + b) = 2(a + b)$이다((K12)의 (i), (K7)의 $1 + 1 = 2$, (K4)).

**(8)의 증명.** $\mathbb{C}$의 내적의 $(z, z)$에서의 값은 $z\overline{z}$이고([[standard-complex-inner-product|ℂⁿ 의 표준내적]]의 (4)), 절댓값의 (2)에 의해 $z\overline{z} = \iota(|z|^2)$이다. 절댓값의 (1)에 의해 $0 \le |z|$이므로 (2)를 $c = |z|$에 쓰면 $\lVert z \rVert = |z|$이다. $\mathbb{C}^n$에서는 표준내적의 (1)에 의해 $\langle z, z \rangle = \iota\bigl(\sum_{k=1}^{n} |z_k|^2\bigr)$이므로 복소수체의 (2)의 (ii)에 의해 $\operatorname{Re} \langle z, z \rangle = \sum_{k=1}^{n} |z_k|^2$이고, 노름의 정의가 첫 식이다. 표준내적의 (2)에 의해 $\langle e_k, e_k \rangle = 1$이므로 (4)에 의해 $e_k$는 단위벡터이다. 실수의 경우: 표준내적의 (3)에 의해 $\langle \iota(x), \iota(x) \rangle = \iota(\langle x, x \rangle)$이므로 $\operatorname{Re} \langle \iota(x), \iota(x) \rangle = \langle x, x \rangle$이고, $\lVert \iota(x) \rVert = \sqrt{\langle x, x \rangle}$는 [[norm-in-inner-product-space|내적공간의 노름]]의 정의의 $\lVert x \rVert$이다. $\blacksquare$
:::

## 예시와 반례

:::example[ℂ² 의 벡터의 노름과 정규화]
$z = (3, 4i) \in \mathbb{C}^2$이면 [[modulus-of-complex-number|복소수의 절댓값]]의 (3), (5)에 의해 $|3| = 3$, $|4i| = |4||i| = 4$이므로 (8)에 의해 $\lVert z \rVert^2 = 3^2 + 4^2 = 9 + 16 = 25$이고, $5 \cdot 5 = 25$이며 $0 \le 5$이므로 $\lVert z \rVert = 5$입니다. 정규화한 벡터는 $5^{-1} z = (3 \cdot 5^{-1},\ 4 \cdot 5^{-1}\, i)$이고 (4)에 의해 단위벡터입니다. 직접 계산해도 자기 자신과의 표준내적은 $9 \cdot 25^{-1} + 16 \cdot 25^{-1} = 1$입니다. $iz = (3i, -4)$의 노름은 (3)에 의해 $|i| \cdot 5 = 5$이고, 직접 계산해도 $9 + 16 = 25$입니다. 그래서 $i \cdot 5^{-1} z = (3 \cdot 5^{-1}\, i,\ -4 \cdot 5^{-1})$도 $z$와 같은 방향의 단위벡터입니다.
:::

:::counterexample[실수판 극화식을 y = ix 에 쓴 계산]
복소 내적공간의 $x \ne 0_V$와 $y = ix$를 생각합니다. 복소 내적공간의 (1)에 의해 $\langle x, ix \rangle = \overline{i} \langle x, x \rangle = -i \lVert x \rVert^2$이고, $\lVert x \rVert^2 \ne 0$이므로 이것은 실수인 복소수가 아닙니다. 실수판 식으로 계산하면, (3)에 의해 $\lVert x + ix \rVert = \lVert (1 + i) x \rVert = |1 + i| \lVert x \rVert$이고 $\lVert x - ix \rVert = |1 - i| \lVert x \rVert$이며, [[modulus-of-complex-number|복소수의 절댓값]]의 (1)에 의해 $|1 + i|^2 = 1 + 1 = 2$, $|1 - i|^2 = 1 + (-1)^2 = 2$이므로, $4^{-1}(\lVert x + y \rVert^2 - \lVert x - y \rVert^2) = 4^{-1}(2\lVert x \rVert^2 - 2\lVert x \rVert^2) = 0$입니다. 이것은 실수부 $\operatorname{Re} \langle x, ix \rangle = 0$만 맞힌 것입니다. 허수부는 (6)의 둘째 식으로 $4^{-1}(\lVert x + i(ix) \rVert^2 - \lVert x - i(ix) \rVert^2) = 4^{-1}(\lVert 0_V \rVert^2 - \lVert 2x \rVert^2) = -\lVert x \rVert^2$이고, 두 부분을 합친 $-i\lVert x \rVert^2$이 맞는 값입니다.
:::

## 확인 질문

:::check[복소 내적공간에서 $\lVert x \rVert = 2$, $\lVert y \rVert = 1$, $\langle x, y \rangle = 1 - i$이면 $\lVert x + iy \rVert^2$은 무엇인가?]
(5)의 셋째 식에 의해 $\lVert x + iy \rVert^2 = 4 + 1 + 2 \operatorname{Im}(1 - i) = 5 - 2 = 3$입니다. 직접 펼쳐도 $\langle x + iy, x + iy \rangle = 4 + \overline{i}(1 - i) + i\,\overline{(1 - i)} + 1 = 5 + (-i - 1) + (i - 1) = 3$입니다.
:::

:::check[단위벡터 $u$와 복소수 $\alpha$에서 $\alpha u$가 단위벡터인 것은 언제인가?]
(3)에 의해 $\lVert \alpha u \rVert = |\alpha| \cdot 1 = |\alpha|$이므로 정확히 $|\alpha| = 1$일 때입니다. 예를 들어 $\alpha = -1$, $\alpha = i$, $\alpha = 3 \cdot 5^{-1} + 4 \cdot 5^{-1}\, i$이면 단위벡터이고, $\alpha = 1 + i$이면 $\lVert \alpha u \rVert = |1 + i|$이고 [[modulus-of-complex-number|복소수의 절댓값]]의 (1)에 의해 $|1 + i|^2 = 1 + 1 = 2$이므로 단위벡터가 아닙니다.
:::
