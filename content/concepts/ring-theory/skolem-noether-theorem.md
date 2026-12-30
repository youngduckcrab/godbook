---
title: 스콜렘–뇌터 정리
title_en: Skolem–Noether Theorem
aliases: [스콜렘-뇌터 정리, 스콜렘 뇌터 정리, 중심 단순 대수의 자기동형, 대수의 내부자기동형, 대수의 미분, Skolem-Noether theorem, inner automorphism of an algebra, inner derivation of an algebra]
kind: theorem
field: ring-theory
msc: ["16K20", "16W20", "16W25"]
level: undergrad
summary: 단순 대수에서 중심 단순 대수로 가는 두 준동형은 가역원 하나로 켤레를 취하는 것만큼만 다르다. 그래서 중심 단순 대수의 자기동형은 모두 내부자기동형이고, 최소다항식이 같고 기약인 두 원소는 켤레이며, 미분은 모두 원소 하나와의 교환자이다.
requires: [field, center-and-opposite-ring, central-simple-algebra, tensor-product-of-algebras, simple-ring, division-ring, left-module, homomorphism-of-left-modules, endomorphism-ring-of-a-left-module, matrix-ring-over-a-ring, minimal-polynomial-in-a-finite-dimensional-algebra, irreducible-polynomial, matrices-and-linear-maps-over-a-field, group, first-isomorphism-theorem, quaternion]
proof: full
sources:
  - ref: stacks-project-brauer
    loc: "Theorem 074Q, brauer.tex:483–508; Lemma 074R, brauer.tex:510–520"
    checked: original
    note: "출처는 오른쪽 가군으로 쓰고, 단순 A-가군 M 과 L = End_A(M) 에 대하여 M 위의 두 B ⊗ L^op-가군 구조를 견주어 f(b) = xg(b)x⁻¹ 인 x 를 얻는다. (1)의 증명은 이것을 왼쪽 가군으로 옮긴 것이고, 그러면 반대환 없이 B ⊗ L 이 된다. 이 항목은 g(b) = uf(b)u⁻¹ 로 쓰므로 u 는 출처의 x⁻¹ 의 자리에 있다. Lemma 074R 이 (2)의 첫 문장이다."
  - ref: coquand-lombardi-neuwirth-central-simple-algebras
    loc: "Proposition 1.4, p.5; Theorem 3.3, p.7; Remark 3.5, p.8"
    checked: original
    note: "출처는 중심 단순 대수의 자기동형이 내부적이라는 것을, 행렬대수가 되는 확대에서 증명하고 내려오는 방법으로 보인다. (2)의 첫 문장과 같은 진술이고 증명은 다르다. Remark 3.5 는 A ⊗ A^op 가 행렬대수라는 것을 써서 자기동형을 행렬대수로 늘리는 다른 증명이다. Proposition 1.4 는 행렬대수의 자기동형군이 PGL_q(F) 라는 것으로, (2)의 끝에서 행렬대수를 다룬 것에 해당한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$가 [[field|체]]이고 $A$가 $k$ 위의 [[central-simple-algebra|중심 단순 대수]]라 하자. 가역원, $x^{-1}$, $A^{\times}$는 [[field|가역원과 체]]의 것이고, $k \subseteq Z(A)$로 보는 약속, 부분대수, 중심화 $C_A(S)$는 [[center-and-opposite-ring|환의 중심과 중심화, 반대환]]의 것, 단순 대수는 [[simple-ring|단순환]]의 것, 원소의 최소다항식 $m_a$와 $k[a]$는 [[minimal-polynomial-in-a-finite-dimensional-algebra|유한차원 대수의 원소와 최소다항식]]의 것이다. $k$-대수 준동형은 $1$을 $1$로 보낸다. 행렬환은 [[matrix-ring-over-a-ring|환 위의 행렬환]]의 것이다.

**내부자기동형.** $u \in A^{\times}$이면 $x$를 $uxu^{-1}$로 보내는 함수 $A \to A$는 $k$-대수의 동형사상이다. 이런 함수를 $A$의 **내부자기동형**(inner automorphism)이라 한다. $x, y \in A$에 대하여 $y = uxu^{-1}$인 $u \in A^{\times}$가 있으면 $x$와 $y$가 $A$에서 **켤레**라고 한다. $k$-대수의 동형사상 $A \to A$ 전체의 집합을 $\operatorname{Aut}_k(A)$로 쓴다. 이것은 합성을 연산으로 하는 [[group|군]]이다.

다음이 성립한다.

1. (**스콜렘–뇌터 정리**) $B$가 단순 $k$-대수이고 $f, g : B \to A$가 $k$-대수 준동형이라 하자. $B$가 유한차원이라고 가정하지 않아도 된다.
   - (i) 모든 $b \in B$에서 $g(b) = u\,f(b)\,u^{-1}$인 $u \in A^{\times}$가 있다.
   - (ii) $u$가 (i)의 원소이고 $v \in A^{\times}$이면, 모든 $b \in B$에서 $g(b) = v\,f(b)\,v^{-1}$인 것은 정확히 $u^{-1}v \in C_A(f(B))$일 때이다.
2. (자기동형) $A$에서 $A$로의 $k$-대수 준동형은 모두 내부자기동형이다. $u$를 $x$에서의 값이 $uxu^{-1}$인 함수로 보내는 함수는 군의 동형 $A^{\times}/k^{\times} \cong \operatorname{Aut}_k(A)$를 준다. 특히 $n$이 자연수이면 $\operatorname{Aut}_k(M_{n \times n}(k)) \cong M_{n \times n}(k)^{\times}/k^{\times}$이다. 여기서 $c \in k^{\times}$는 $cI_n$으로 본다.
3. (단순 부분대수) $B$, $B'$이 $A$의 부분대수이고 단순환이며 $\theta : B \to B'$이 $k$-대수의 동형사상이면, 모든 $b \in B$에서 $\theta(b) = ubu^{-1}$인 $u \in A^{\times}$가 있다. 이때 $B' = uBu^{-1}$이다.
4. (켤레인 원소) $a, a' \in A$라 하자.
   - (i) $a$와 $a'$이 켤레이면 $m_a = m_{a'}$이다. $m_a = m_{a'}$이고 이 다항식이 $k$ 위에서 [[irreducible-polynomial|기약]]이면 $a$와 $a'$은 켤레이다.
   - (ii) $A$가 [[division-ring|나눗셈환]]이면, $a$와 $a'$이 켤레인 것은 정확히 $m_a = m_{a'}$일 때이다.
   - (iii) $x \in A$가 $x^2 = c \in k$를 만족하고 $c$가 $k$의 원소의 제곱이 아니라고 하자. 그러면 $uxu^{-1} = -x$인 $u \in A^{\times}$가 있다.
5. (미분) $k$-선형사상 $\delta : A \to A$가 모든 $x, y \in A$에서
   $$
   \delta(xy) = \delta(x)y + x\delta(y)
   $$
   를 만족할 때 $\delta$를 $A$의 **미분**(derivation)이라 한다. $\delta$가 $A$의 미분인 것은 정확히 모든 $x \in A$에서 $\delta(x) = cx - xc$인 $c \in A$가 있을 때이다. $c, c' \in A$가 같은 미분을 주는 것은 정확히 $c - c' \in k$일 때이다.
:::

:::english
Let $A$ be a central simple algebra over a field $k$.

1. If $B$ is a simple $k$-algebra and $f, g : B \to A$ are $k$-algebra homomorphisms, then there is a unit $u$ of $A$ with $g(b) = u f(b) u^{-1}$ for all $b \in B$; another unit $v$ has the same property exactly when $u^{-1}v$ centralizes $f(B)$.
2. Every $k$-algebra endomorphism of $A$ is an inner automorphism, and $\operatorname{Aut}_k(A) \cong A^{\times}/k^{\times}$.
3. Every $k$-isomorphism between simple subalgebras of $A$ is conjugation by a unit of $A$.
4. Two elements of $A$ with the same irreducible minimal polynomial are conjugate; in a division algebra, two elements are conjugate exactly when their minimal polynomials agree. If $x^2 = c \in k$ and $c$ is not a square in $k$, then $x$ is conjugate to $-x$.
5. Every derivation of $A$ is of the form $x \mapsto cx - xc$, with $c$ unique up to adding an element of $k$.
:::

## 직관

벡터공간에서 기저를 바꾸면 선형사상의 행렬은 켤레로 바뀝니다. 스콜렘–뇌터 정리는 단순 대수를 중심 단순 대수 안에 넣는 방법이 기저를 바꾸는 것만큼만 다르다는 정리입니다. 안에 넣은 모양만 다르고, 큰 대수의 가역원 하나로 서로 옮겨집니다.

까닭은 가군에 있습니다. $B$를 $A$에 넣는 것은 $A$의 단순가군 $S$에 $B$를 작용시키는 것입니다. 두 준동형은 $S$에 두 가지 작용을 주지만, 유한차원 단순 대수의 가군은 유한한 차원이 같으면 동형입니다. 그 동형사상이 바로 찾는 가역원입니다. $S$와 교환하는 사상까지 함께 지키게 하면 이 동형사상이 $A$의 원소가 됩니다.

미분은 자기동형을 아주 조금 움직인 것입니다. $\delta$가 미분이면 $x$를 $\begin{pmatrix} x & \delta(x) \\ 0 & x \end{pmatrix}$로 보내는 함수가 준동형입니다. 이 준동형에 정리를 쓰면 미분도 원소 하나에서 온다는 것을 얻습니다.

## 증명

:::idea
단순 왼쪽 $A$-가군 $S$와 $L = \operatorname{End}_A(S)$를 잡는다. $f$와 $g$로 $S$ 위에 왼쪽 $B \otimes_k L$-가군 구조를 하나씩 준다. $B \otimes_k L$이 단순환이고 두 가군의 차원이 같으므로 두 가군은 동형이다. 동형사상은 $L$과 교환하므로 $A$의 원소를 왼쪽에서 곱하는 것이다.
:::

:::hint
$f(b)$를 곱하는 것과 $l \in L$을 적용하는 것은 왜 교환하는가? 둘이 교환하면 $b \otimes l$을 $S$에 어떻게 작용시킬 수 있는가?
:::

:::hint
(5)에서는 $\delta$로 $A$에서 $M_{2 \times 2}(A)$로 가는 준동형을 만들고, 대각행렬로 보내는 준동형과 견준다.
:::

:::proof
**1의 증명.** (i) $B$는 단순환이므로 [[simple-ring|단순환]]의 (4)에 의해 $f$는 단사이고, $\dim_k B \le \dim_k A$이므로 $B$는 유한차원이다.

$A$의 $\{0\}$이 아닌 왼쪽 아이디얼 가운데 $k$ 위의 차원이 가장 작은 것을 $S$라 하자. $S$는 단순 왼쪽 $A$-가군이고 $k$ 위에서 유한차원이다. $L = \operatorname{End}_A(S)$라 하자. 단순환의 (3)의 (iii)에 의해 $L$은 $k$ 위의 유한차원 나눗셈대수이고, (3)의 (iv)에 의해 $Z(L)$은 $Z(A) = k$의 상, 곧 $\{c\,i_S : c \in k\}$이다. 따라서 [[central-simple-algebra|중심 단순 대수]]의 (2)의 (ii)에 의해 $L$은 $k$ 위의 중심 단순 대수이다. 그 항목의 (4)의 (i)과 [[tensor-product-of-algebras|체 위의 대수의 텐서곱]]의 (4)의 (ii)에 의해 $B \otimes_k L \cong L \otimes_k B$는 단순 $k$-대수이고, 그 항목의 (1)의 (iii)에 의해 유한차원이다.

$b \in B$를 $s$에서의 값이 $f(b)s$인 함수로 보내는 함수 $B \to L(S, S)$는 $k$-대수 준동형이고($L(S, S)$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 것이다. [[left-module|왼쪽 가군]]의 (10)), 포함 함수 $L \to L(S, S)$도 $k$-대수 준동형이다([[homomorphism-of-left-modules|왼쪽 가군의 준동형]]의 (8)의 (ii)와 [[endomorphism-ring-of-a-left-module|왼쪽 가군의 자기준동형환]]의 (6)). $l \in L$은 $A$-준동형이므로 $f(b)\,l(s) = l(f(b)s)$이고, 두 상은 원소마다 교환한다. 그러므로 체 위의 대수의 텐서곱의 (3)에 의해 $b \otimes l$을 $s$에서의 값이 $f(b)\,l(s)$인 함수로 보내는 $k$-대수 준동형 $B \otimes_k L \to L(S, S)$가 있다. 이것으로 $S$를 왼쪽 $B \otimes_k L$-가군으로 본 것을 $S_f$라 하고, $f$ 대신 $g$로 만든 것을 $S_g$라 하자.

$S_f$와 $S_g$는 $k$ 위의 차원이 같고 $B \otimes_k L$은 유한차원 단순 대수이므로, 단순환의 (3)의 (ii)에 의해 $B \otimes_k L$-가군의 동형사상 $\varphi : S_f \to S_g$가 있다. $\varphi : S \to S$는 전단사인 $k$-선형사상이고, 모든 $b \in B$, $l \in L$, $s \in S$에서
$$
\varphi\bigl(f(b)\,l(s)\bigr) = g(b)\,l(\varphi(s))
$$
이다. $b = 1$로 두면 $\varphi(l(s)) = l(\varphi(s))$이므로 $\varphi \in \operatorname{End}_L(S)$이다. $\varphi$는 전단사이므로 왼쪽 가군의 자기준동형환의 (1)의 (i)에 의해 $\operatorname{End}_L(S)$의 가역원이다. 단순환의 (3)의 (iii)의 동형사상 $A \to \operatorname{End}_L(S)$에 의해, 모든 $s \in S$에서 $\varphi(s) = us$인 $u \in A^{\times}$가 있다. $l = i_S$로 두면 모든 $s$에서 $uf(b)s = g(b)us$이고, 같은 동형사상이 단사이므로 $uf(b) = g(b)u$이다. 곧 $g(b) = u\,f(b)\,u^{-1}$이다.

(ii) $z = u^{-1}v$라 하면 $v = uz$이다. $v\,f(b)\,v^{-1} = u\,f(b)\,u^{-1}$인 것은 정확히 $z\,f(b)\,z^{-1} = f(b)$일 때, 곧 $z\,f(b) = f(b)\,z$일 때이다.

**2의 증명.** $A$는 단순환이므로 $\theta : A \to A$가 $k$-대수 준동형이면 (1)의 (i)을 $B = A$, $f = i_A$, $g = \theta$에 써서 첫 문장을 얻는다. $u$를 $x$에서의 값이 $uxu^{-1}$인 함수로 보내는 함수를 $\gamma : A^{\times} \to \operatorname{Aut}_k(A)$라 하자. $(uv)x(uv)^{-1} = u(vxv^{-1})u^{-1}$이므로 $\gamma$는 군 준동형이고, 방금 보인 것에 의해 전사이다. $\gamma(u) = i_A$인 것은 정확히 $u$가 모든 $x \in A$와 교환할 때, 곧 $u \in Z(A) = k$일 때이므로 핵은 $k^{\times}$이다. [[first-isomorphism-theorem|제1 동형 정리]]의 (3)에 의해 동형을 얻는다. $M_{n \times n}(k)$는 중심 단순 대수의 (2)의 (ii)에 의해 중심 단순 대수이다.

**3의 증명.** $f$를 포함 함수 $B \to A$, $g(b) = \theta(b)$로 두고 (1)의 (i)을 쓴다.

**4의 증명.** (i) $a' = uau^{-1}$이면 $x$를 $uxu^{-1}$로 보내는 함수는 단사인 $k$-대수 준동형이므로 [[minimal-polynomial-in-a-finite-dimensional-algebra|유한차원 대수의 원소와 최소다항식]]의 (2)의 (iii)에 의해 $m_a = m_{a'}$이다. 거꾸로 $m = m_a = m_{a'}$이 기약이라 하자. 그 항목의 (3)에 의해 $h + mk[X]$를 $h(a)$로 보내는 함수 $k[X]/mk[X] \to k[a]$와 $h(a')$으로 보내는 함수 $k[X]/mk[X] \to k[a']$은 환 동형사상이고 $k$-선형사상이다. 앞의 것의 역함수와 뒤의 것을 합성하면 $\theta(h(a)) = h(a')$인 $k$-대수의 동형사상 $\theta : k[a] \to k[a']$을 얻고, $\theta(a) = a'$이다. $k[a]$가 단순환이라는 것을 보이자. $h(a) \ne 0$이면 $m \nmid h$이고 $m$은 기약이므로 $hq + mr = 1$인 $q, r \in k[X]$가 있다. 따라서 $h(a)q(a) = 1$이고, 가환환 $k[a]$는 체이다. 단순환의 (4)에 의해 $k[a]$와 $k[a']$은 단순환이므로 (3)을 쓰면 된다.

(ii) $A$가 나눗셈환이면 유한차원 대수의 원소와 최소다항식의 (5)의 (i)에 의해 $m_a$는 기약이므로 (i)에서 나온다.

(iii) $c$가 제곱이 아니므로 $x \notin k$이고 $\deg m_x \ge 2$이다. $X^2 - c$에 $x$를 대입하면 $0$이므로 $m_x \mid X^2 - c$이고, $m_x = X^2 - c$이다. 이것은 $k$ 안에 근이 없는 이차식이므로 [[irreducible-polynomial|기약 다항식]]의 (5)에 의해 기약이다. $(-x)^2 = c$이고 $-x \notin k$이므로 같은 까닭으로 $m_{-x} = X^2 - c$이다. (i)을 쓴다.

**5의 증명.** $c \in A$이고 $\delta(x) = cx - xc$이면 $\delta$는 $k$-선형사상이고
$$
\begin{aligned}
&\delta(x)y + x\delta(y) \\
&\quad = (cx - xc)y + x(cy - yc) \\
&\quad = cxy - xyc = \delta(xy)
\end{aligned}
$$
이다. $c$와 $c'$이 같은 미분을 주는 것은 정확히 $c - c'$이 모든 $x \in A$와 교환할 때, 곧 $c - c' \in Z(A) = k$일 때이다.

거꾸로 $\delta$가 미분이라 하자. $\delta(1) = \delta(1) + \delta(1)$이므로 $\delta(1) = 0$이다. $x \in A$에 대하여
$$
\begin{aligned}
f(x) &= \begin{pmatrix} x & 0 \\ 0 & x \end{pmatrix}, \\
g(x) &= \begin{pmatrix} x & \delta(x) \\ 0 & x \end{pmatrix}
\end{aligned}
$$
로 정하자. $f$와 $g$는 $k$-선형이고 $1$을 $I_2$로 보내며, $g(x)g(y)$의 $(1, 2)$ 성분은 $x\delta(y) + \delta(x)y = \delta(xy)$이므로 둘 다 $k$-대수 준동형 $A \to M_{2 \times 2}(A)$이다. $M_{2 \times 2}(A)$는 중심 단순 대수의 (2)의 (iii)에 의해 $k$ 위의 중심 단순 대수이고 $A$는 단순환이므로, (1)의 (i)에 의해 모든 $x \in A$에서 $g(x)u = uf(x)$인 $u \in M_{2 \times 2}(A)^{\times}$가 있다. $u = \begin{pmatrix} p & q \\ r & s \end{pmatrix}$라 하면
$$
\begin{aligned}
&g(x)u \\
&\quad = \begin{pmatrix} xp + \delta(x)r & xq + \delta(x)s \\ xr & xs \end{pmatrix}, \\
&uf(x) = \begin{pmatrix} px & qx \\ rx & sx \end{pmatrix}
\end{aligned}
$$
이다. 둘째 행을 견주면 $r$과 $s$는 모든 $x \in A$와 교환하므로 $r, s \in k$이다. $u$는 가역이고 $r = s = 0$이면 모든 $w \in M_{2 \times 2}(A)$에서 $uw$의 둘째 행이 $0$이므로, $r$과 $s$ 가운데 적어도 하나는 $0$이 아니다. $r \ne 0$이면 첫째 열의 첫째 행에서 $\delta(x)r = px - xp$이고, $c = r^{-1}p$로 두면 $r \in k$이므로 $\delta(x) = cx - xc$이다. $r = 0$이면 $s \ne 0$이고 둘째 열에서 $c = s^{-1}q$로 두면 된다.
:::

## 예시와 반례

:::example[사원수에서 $\mathbf{i}$를 $\mathbf{j}$로 옮기기]
[[quaternion|사원수]] $\mathbf{i}$, $\mathbf{j}$, $-\mathbf{i}$는 모두 제곱이 $-\mathbf{1}$이고 $\mathbb{R}$ 위의 최소다항식이 $X^2 + 1$입니다. (4)의 (ii)에 의해 셋은 $\mathbf{H}$에서 켤레입니다. $u = \mathbf{1} + \mathbf{k}$로 두면 $u\mathbf{i} = \mathbf{i} + \mathbf{j} = \mathbf{j}u$이므로 $u\mathbf{i}u^{-1} = \mathbf{j}$입니다. 또 $\mathbf{j}\mathbf{i} = -\mathbf{i}\mathbf{j}$이므로 $\mathbf{j}\mathbf{i}\mathbf{j}^{-1} = -\mathbf{i}$입니다. 뒤의 것이 (4)의 (iii)입니다.
:::

:::example[$2 \times 2$ 행렬의 자기동형 하나]
$A = M_{2 \times 2}(k)$에서
$$
\begin{pmatrix} a & b \\ c & d \end{pmatrix}
\quad\text{를}\quad
\begin{pmatrix} d & -c \\ -b & a \end{pmatrix}
$$
로 보내는 함수는 $k$-대수의 동형사상입니다. 수반행렬을 취하는 것과 전치하는 것은 둘 다 곱의 순서를 뒤집으므로, 이어서 하면 순서가 보존됩니다. (2)에 의해 이것은 내부자기동형이어야 합니다. 실제로 $u = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}$로 켤레를 취하는 것입니다.
:::

:::counterexample[$B$가 단순환이 아닐 때]
$B = k \times k$에서 $M_{3 \times 3}(k)$로 가는 두 준동형을 $f(s, t) = \operatorname{diag}(s, t, t)$, $g(s, t) = \operatorname{diag}(s, s, t)$로 정합니다. $uf(1, 0) = g(1, 0)u$라 하면 왼쪽은 $uE_{1,1}$이므로 둘째 열과 셋째 열이 $0$입니다. 오른쪽은 $u$의 셋째 행을 $0$으로 바꾼 것입니다. 그래서 $u$의 둘째 열과 셋째 열은 셋째 성분 말고는 모두 $0$이고, 두 열이 일차종속이므로 $u$는 가역이 아닙니다. $k \times k$의 단순가군은 두 종류여서, 차원이 같은 가군도 두 종류가 몇 번씩 나오는지에 따라 달라질 수 있습니다.
:::

:::counterexample[$A$의 중심이 $k$보다 클 때]
$k = \mathbb{R}$, $A = B = \mathbb{C}$라 하고 $f$를 항등함수, $g$를 켤레복소수를 취하는 함수로 놓습니다. $A$는 가환환이므로 켤레를 취해도 원소가 그대로이고, $g(b) = u\,f(b)\,u^{-1}$인 $u$는 없습니다. $\mathbb{C}$는 $\mathbb{R}$ 위의 단순 대수이지만 중심 단순 대수가 아닙니다.
:::

## 확인 질문

:::check[$M_{n \times n}(\mathbb{C})$에서 성분마다 켤레복소수를 취하는 함수는 (2)에 어긋나는가?]
어긋나지 않습니다. 이 함수는 환의 자기동형이지만 $iI_n$을 $-iI_n$으로 보내므로 $\mathbb{C}$-대수 준동형이 아닙니다. 내부자기동형은 중심의 원소를 그대로 두므로 이 함수는 내부자기동형도 아닙니다. (2)는 $k$의 원소를 그대로 두는 자기동형에 관한 것입니다.
:::

:::check[$\mathbf{H}$에서 $\mathbf{i}$와 $\mathbf{j}$를 맞바꾸는 $\mathbb{R}$-대수의 자기동형이 있는가? $\mathbf{k}$는 어디로 가는가?]
있습니다. $u = \mathbf{i} + \mathbf{j}$로 두면 $u\mathbf{i} = -\mathbf{1} - \mathbf{k} = \mathbf{j}u$이고 $u\mathbf{j} = -\mathbf{1} + \mathbf{k} = \mathbf{i}u$이므로 $u$로 켤레를 취하면 $\mathbf{i}$와 $\mathbf{j}$가 맞바뀝니다. $\mathbf{k} = \mathbf{i}\mathbf{j}$는 $\mathbf{j}\mathbf{i} = -\mathbf{k}$로 갑니다.
:::

:::check[$k[X]/X^2k[X]$에서 $\delta(a + bX) = bX$로 정한 함수는 미분인가? (5)의 꼴인가?]
$X$의 류를 $t$라 하면 $\delta(a + bt) = bt$입니다. $(a + bt)(a' + b't) = aa' + (ab' + ba')t$이므로 $\delta$는 곱의 규칙을 만족하고 미분의 조건에 맞습니다. 그러나 이 환은 가환환이어서 $cx - xc$는 언제나 $0$입니다. $\delta(t) = t \ne 0$이므로 (5)의 꼴이 아닙니다. 이 환은 단순환도 아니고 중심도 $k$보다 큽니다.
:::
