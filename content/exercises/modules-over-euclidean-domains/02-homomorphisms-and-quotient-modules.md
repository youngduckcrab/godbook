---
written_by: Claude
status: reviewed
sources:
  - ref: judson-abstract-algebra
    loc: "11.4절 Exercises, 연습문제 13 (p. 139) — 문제 'ℚ를 ℤ로 나눈 몫'과 같은 대상(출처는 Q/Z ≅ Q 인지 묻는다. 이 문제의 1과 2에서 보이는 것, 곧 ℚ/ℤ 의 모든 원소가 0 이 아닌 정수에 죽는다는 것이 그 물음에 답하는 한 방법이다)"
  - ref: judson-abstract-algebra
    loc: "11.4절 Exercises, 연습문제 5 (p. 138)와 11 (p. 139) — 문제 'R/I에서 나가는 준동형'과 닮은 발상(출처는 Z24 에서 Z18 로 가는 준동형을 모두 기술하게 하고, 순환군에서 나가는 준동형이 생성원에서의 값으로 정해짐을 보이게 한다. 이 문제는 R/I 에서 나가는 준동형을 1 + I 의 값으로 세고, 과녁을 ℚ/ℤ 로 둔다)"
  - ref: macdonald-modern-algebra
    loc: "Intro to Modules 장, Module Homomorphisms 절의 Hom 소절, Theorem 'Hom_R(R,M) ≅ M'(thm-hom-iso)과 그 뒤의 연습문제, source/main.ptx:14069–14089 — 문제 'R/I에서 나가는 준동형'과 같은 발상(출처는 R 에서 나가는 준동형을 1 에서의 값으로 정하는 것과, Hom_ℤ(ℤ/n, ℤ/m) ≅ ℤ/gcd(m, n) 을 보이게 하는 연습문제를 둔다. 이 문제는 R/I 에서 나가는 준동형을 I 가 죽이는 원소로 정하고, 과녁을 ℚ/ℤ 로 둔다)"
added: 2026-12-08
---

:::exercise[ℤ³에서 ℤ²로 가는 준동형의 핵, 상, 몫]
$\mathbb{Z}$-준동형 $\varphi : \mathbb{Z}^3 \to \mathbb{Z}^2$을 $e_1$, $e_2$, $e_3$을 차례로 $(1, 4)$, $(2, 5)$, $(3, 6)$으로 보내는 것으로 정하자.

1. $\operatorname{Ker} \varphi = \mathbb{Z}(1, -2, 1)$임을 보여라.
2. $\operatorname{Ran} \varphi = \{(x, y) \in \mathbb{Z}^2 : 3 \mid y - x\}$임을 보여라.
3. $\mathbb{Z}^2/\operatorname{Ran} \varphi \cong \mathbb{Z}_3$임을 보여라.
:::

:::solution
[[module-homomorphism-examples|가군 준동형의 예]]의 (3)에 의해 이런 $\varphi$는 정확히 하나 있고, 모든 $(a, b, c) \in \mathbb{Z}^3$에서
$$
\begin{aligned}
&\varphi(a, b, c) \\
&\quad = a(1, 4) + b(2, 5) + c(3, 6) \\
&\quad = (a + 2b + 3c,\ 4a + 5b + 6c)
\end{aligned}
$$
이다. $\mathbb{Z}^n$의 연산은 [[module|가군]]의 (3)의 (ii)에 의해 성분마다 한다.

1. $\varphi(a, b, c) = (0, 0)$이라 하자. 둘째 성분에서 첫째 성분의 $4$배를 빼면 $-3b - 6c = 0$이므로 $b = -2c$이고, 첫째 성분에서 $a = -2b - 3c = 4c - 3c = c$이다. 따라서 $(a, b, c) = c(1, -2, 1)$이다. 거꾸로
   $$
   \begin{aligned}
   &\varphi(1, -2, 1) \\
   &\quad = (1 - 4 + 3,\ 4 - 10 + 6) \\
   &\quad = (0, 0)
   \end{aligned}
   $$
   이고 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 (1)에 의해 핵은 부분가군이므로 모든 $c(1, -2, 1)$이 핵에 속한다. 따라서 $\operatorname{Ker} \varphi = \mathbb{Z}(1, -2, 1)$이다.

2. 오른쪽 집합을 $L$이라 하자. $(x, y) = \varphi(a, b, c)$이면 $y - x = 3a + 3b + 3c = 3(a + b + c)$이므로 $(x, y) \in L$이다. 거꾸로 $(x, y) \in L$이면 $y = x + 3t$인 정수 $t$가 있고,
   $\varphi(2t - x,\ x - t,\ 0)$의 첫째 성분은 $(2t - x) + 2(x - t) = x$이고 둘째 성분은 $4(2t - x) + 5(x - t) = x + 3t = y$이므로 $(x, y) \in \operatorname{Ran} \varphi$이다.

3. $\psi : \mathbb{Z}^2 \to \mathbb{Z}_3$을 $\psi(x, y) = [x - y]$로 정하자. [[integers-modulo-n|법 n의 정수]]의 (2)에 의해
   $$
   \begin{aligned}
   &\psi\bigl((x, y) + (x', y')\bigr) \\
   &\quad = [(x - y) + (x' - y')] \\
   &\quad = \psi(x, y) + \psi(x', y')
   \end{aligned}
   $$
   이므로 $\psi$는 덧셈군의 군 준동형이고, [[module-homomorphism|가군 준동형]]의 (7)의 (i)에 의해 $\mathbb{Z}$-준동형이다. 법 $n$의 정수의 (1)에 의해 $\mathbb{Z}_3$의 원소는 $[r]$($0 \le r \le 2$)이고 $[r] = \psi(r, 0)$이므로 $\psi$는 전사이다. $\psi(x, y) = [0]$인 것은 [[equivalence-classes-equal-iff-related|두 동치류가 같을 조건]]과 [[congruence-modulo-n|합동 (mod n)]]의 정의에 의해 정확히 $3 \mid x - y$, 곧 $3 \mid y - x$일 때이므로 2에 의해 $\operatorname{Ker} \psi = \operatorname{Ran} \varphi$이다. [[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]]의 (3)에 의해 $\mathbb{Z}^2/\operatorname{Ran} \varphi \cong \mathbb{Z}_3$이다.
:::

:::exercise[전사 준동형으로 당긴 부분가군의 몫]
$R$가 단위원을 갖는 가환환이고 $\varphi : M \to M'$이 전사인 $R$-준동형이며, $N'$이 $M'$의 부분가군이라 하자. $N = \varphi^{-1}(N')$으로 두면 $M/N \cong M'/N'$임을 보여라.
:::

:::solution
[[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 (2)에 의해 $N$은 $M$의 부분가군이므로 몫가군 $M/N$이 있다. [[quotient-module|몫가군]]의 (3)에 의해 표준 준동형 $\pi_{N'} : M' \to M'/N'$은 전사인 $R$-준동형이고 $\operatorname{Ker} \pi_{N'} = N'$이다. $\chi = \pi_{N'} \circ \varphi : M \to M'/N'$으로 두면 [[module-homomorphism|가군 준동형]]의 (3)에 의해 $\chi$는 $R$-준동형이다.

*$\chi$는 전사이다.* $M'/N'$의 원소 $z$를 잡으면 $\pi_{N'}$이 전사이므로 $z = \pi_{N'}(y)$인 $y \in M'$이 있고, $\varphi$가 전사이므로 $y = \varphi(x)$인 $x \in M$이 있다. 그러면 $\chi(x) = \pi_{N'}(\varphi(x)) = z$이다.

*$\operatorname{Ker} \chi = N$이다.* 핵과 상의 (7)에 의해
$$
\begin{aligned}
\operatorname{Ker}(\pi_{N'} \circ \varphi) &= \varphi^{-1}(\operatorname{Ker} \pi_{N'}) \\
&= \varphi^{-1}(N') = N
\end{aligned}
$$
이다.

[[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]]의 (3)에 의해 $M/\operatorname{Ker} \chi \cong M'/N'$이고, 곧 $M/N \cong M'/N'$이다.
:::

:::exercise[ℚ에서 나가는 ℤ-준동형]
$\mathbb{Q}$와 $\mathbb{Z}$를 [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (2)로 $\mathbb{Z}$-가군으로 보고, $n$은 자연수라 하자.

1. $\mathbb{Z}$-준동형 $\mathbb{Q} \to \mathbb{Z}$는 영 준동형뿐임을 보여라.
2. $\mathbb{Z}$-준동형 $\mathbb{Q} \to \mathbb{Z}_n$은 영 준동형뿐임을 보여라.
:::

:::solution
[[rational-numbers-field|유리수체]]의 (5)에 의해 $\mathbb{Z}$-가군 $\mathbb{Q}$에서 정수배 $m \cdot q$는 유리수의 곱 $mq$이고, 가군과 벡터공간·아벨군의 (2)의 (iv)에 의해 $\mathbb{Z}$-가군 $\mathbb{Z}$에서 $m \cdot k$는 정수의 곱 $mk$이며 $\mathbb{Z}_n$에서 $m \cdot [a] = [ma]$이다. $\psi$가 둘 가운데 하나로 가는 $\mathbb{Z}$-준동형이고 $q \in \mathbb{Q}$라 하자. 자연수 $m$마다 $q = m \cdot \tfrac{q}{m}$이므로 [[module-homomorphism|가군 준동형]]의 (1)에 의해
$$\psi(q) = \psi\bigl(m \cdot \tfrac{q}{m}\bigr) = m \cdot \psi\bigl(\tfrac{q}{m}\bigr)$$
이다.

1. $k = \psi(q)$라 하고 $m = |k| + 1$로 두면, 위 식에서 $k = mj$인 정수 $j = \psi(\tfrac{q}{m})$가 있다. $j \ne 0$이면 $|k| = m|j| \ge m = |k| + 1$이 되어 모순이므로 $j = 0$이고 $k = 0$이다. $q$는 아무것이었으므로 $\psi$는 영 준동형이다.

2. $m = n$으로 두고 $\psi(\tfrac{q}{n}) = [a]$라 하면 $\psi(q) = n \cdot [a] = [na]$이다. $n \mid na - 0$이므로 [[equivalence-classes-equal-iff-related|두 동치류가 같을 조건]]의 (2)에 의해 $[na] = [0]$이다. 따라서 $\psi$는 영 준동형이다.
:::

:::exercise[ℚ를 ℤ로 나눈 몫]
$\mathbb{Z}$-가군 $\mathbb{Q}$의 부분가군 $\mathbb{Z}$에 대한 몫가군을 $M = \mathbb{Q}/\mathbb{Z}$라 하자.

1. $M$의 모든 원소 $z$에서 $\operatorname{Ann}_{\mathbb{Z}}(z) \ne \{0\}$임을 보여라.
2. $\operatorname{Ann}_{\mathbb{Z}}(M) = \{0\}$임을 보여라.
3. $M$은 유한생성 가군이 아님을 보여라.
:::

:::solution
[[submodule-examples|부분가군의 예]]의 (2)의 (iii)에 의해 $\mathbb{Z}$는 $\mathbb{Z}$-가군 $\mathbb{Q}$의 부분가군이므로 [[quotient-module|몫가군]] $M$이 있다. [[rational-numbers-field|유리수체]]의 (5)에 의해 $\mathbb{Q}$의 스칼라배는 유리수의 곱이므로, 몫가군의 정의에 의해 정수 $m$과 $q \in \mathbb{Q}$에서 $m(q + \mathbb{Z}) = mq + \mathbb{Z}$이다. 몫가군의 (2)에 의해 $M$의 영원은 $\mathbb{Z}$이고, $q + \mathbb{Z} = \mathbb{Z}$인 것은 정확히 $q \in \mathbb{Z}$일 때이다. 소멸 아이디얼은 [[cyclic-module-and-annihilator|순환 가군과 소멸 아이디얼]]의 것이다.

1. $z = q + \mathbb{Z}$라 하자. 유리수체의 (2)의 (ii)에 의해 $q = \tfrac{a}{b}$인 정수 $a$와 자연수 $b$가 있다. $bq = a \in \mathbb{Z}$이므로 $bz = a + \mathbb{Z} = \mathbb{Z}$이고, $b \in \operatorname{Ann}_{\mathbb{Z}}(z)$, $b \ne 0$이다.

2. $0$은 $\operatorname{Ann}_{\mathbb{Z}}(M)$에 속한다. $m \ne 0$인 정수 $m$을 잡고 $z = \tfrac{1}{2|m|} + \mathbb{Z}$로 두면
   $$mz = \tfrac{m}{2|m|} + \mathbb{Z}$$
   이고 $\tfrac{m}{2|m|}$은 $\tfrac{1}{2}$이나 $-\tfrac{1}{2}$이다. $0 < \tfrac{1}{2} < 1$이므로 둘 다 정수가 아니고, 따라서 $mz \ne \mathbb{Z}$이다. 곧 $m \notin \operatorname{Ann}_{\mathbb{Z}}(M)$이다. 따라서 $\operatorname{Ann}_{\mathbb{Z}}(M) = \{0\}$이다.

3. $M$이 $0$ 이상인 정수 $n$과 원소의 열 $z_1, \dots, z_n$으로 생성된다고 하자. $n = 0$이면 순환 가군과 소멸 아이디얼의 (2)에 의해 $\operatorname{Ann}_{\mathbb{Z}}(M) = \mathbb{Z}$이므로 2와 어긋난다. $n \ge 1$이면 $z_k = q_k + \mathbb{Z}$로 쓰고, 유리수체의 (3)에 의해 모든 $k$에서 $dq_k$가 정수인 자연수 $d$를 잡는다. 그러면 모든 $k$에서 $dz_k = dq_k + \mathbb{Z} = \mathbb{Z}$이므로 순환 가군과 소멸 아이디얼의 (2)에 의해 $d \in \operatorname{Ann}_{\mathbb{Z}}(M)$이다. $d \ne 0$이므로 2와 어긋난다. 따라서 $M$은 유한생성 가군이 아니다.
:::

:::exercise[R/I에서 나가는 준동형]
$R$가 단위원을 갖는 가환환이고 $I$가 $R$의 아이디얼이며 $M$이 $R$-가군이라 하자. $R$를 $R$-가군으로 보아 몫가군 $R/I$를 만들고, 모든 $a \in I$에서 $ax = 0_M$인 $x \in M$ 전체의 집합을 $M_I$로 쓴다.

1. $\psi : R/I \to M$이 $R$-준동형이면 $\psi(1 + I) \in M_I$임을 보여라.
2. 각 $x \in M_I$에 대하여 $1 + I$를 $x$로 보내는 $R$-준동형 $R/I \to M$이 정확히 하나 있음을 보여라.
3. $n$이 자연수이면 $\mathbb{Z}$-준동형 $\mathbb{Z}_n \to \mathbb{Q}/\mathbb{Z}$가 정확히 $n$개 있음을 보여라. 여기서 $\mathbb{Q}/\mathbb{Z}$는 $\mathbb{Z}$-가군 $\mathbb{Q}$를 부분가군 $\mathbb{Z}$로 나눈 몫가군이다.
:::

:::solution
[[submodule|부분가군]]의 (6)에 의해 $I$는 $R$-가군 $R$의 부분가군이므로 [[quotient-module|몫가군]] $R/I$가 있다. 몫가군의 (2)에 의해 $R/I$의 영원은 $I$이고, $a \in I$이면 $a + I = I$이다.

1. $a \in I$이면 몫가군의 정의에 의해 $a(1 + I) = a1 + I = a + I = I$이다. [[module-homomorphism|가군 준동형]]의 정의와 (1)에 의해
   $$
   \begin{aligned}
   a\psi(1 + I) &= \psi\bigl(a(1 + I)\bigr) \\
   &= \psi(I) = 0_M
   \end{aligned}
   $$
   이다. 따라서 $\psi(1 + I) \in M_I$이다.

2. *있다.* [[module-homomorphism-examples|가군 준동형의 예]]의 (2)에 의해 모든 $r \in R$에서 값이 $rx$인 함수 $\varphi : R \to M$은 $R$-준동형이고 $\operatorname{Ker} \varphi = \{r \in R : rx = 0_M\}$이다. $x \in M_I$이므로 $I \subseteq \operatorname{Ker} \varphi$이다. [[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]]의 (1)의 (i)에 의해 모든 $r \in R$에서 $\psi(r + I) = \varphi(r) = rx$인 $R$-준동형 $\psi : R/I \to M$이 있고, $\psi(1 + I) = 1x = x$이다.

   *하나뿐이다.* $\psi$와 $\psi'$이 $1 + I$를 $x$로 보내는 $R$-준동형이라 하자. 몫가군의 (6)의 (iv)에 의해 $R/I = R(1 + I)$이므로 $R/I$의 원소는 $r(1 + I)$($r \in R$) 꼴이고,
   $$
   \begin{aligned}
   \psi\bigl(r(1 + I)\bigr) &= rx \\
   &= \psi'\bigl(r(1 + I)\bigr)
   \end{aligned}
   $$
   이다. 따라서 $\psi = \psi'$이다.

   1과 2를 합하면, $R$-준동형 $\psi : R/I \to M$을 $\psi(1 + I)$로 보내는 대응은 $R$-준동형 $R/I \to M$ 전체에서 $M_I$로 가는 전단사이다.

3. $R = \mathbb{Z}$, $I = n\mathbb{Z}$로 두자. [[ideal|아이디얼]]의 (7)에 의해 $n\mathbb{Z}$는 $\mathbb{Z}$의 아이디얼이고, 몫가군의 (7)의 (ii)에 의해 $\mathbb{Z}$-가군 $\mathbb{Z}/n\mathbb{Z}$는 $\mathbb{Z}_n$과 같으며 $1 + n\mathbb{Z}$는 $[1]$이다. 위의 전단사에 의해 $M = \mathbb{Q}/\mathbb{Z}$에 대한 $M_I$가 원소 $n$개인 집합임을 보이면 된다.

   *$M_I$는 $nz = \mathbb{Z}$인 $z \in M$ 전체이다.* $n \in I$이므로 $M_I$의 원소는 $nz = \mathbb{Z}$를 만족한다. 거꾸로 $nz = \mathbb{Z}$이고 $a = nk \in I$이면 $az = k(nz) = \mathbb{Z}$이다.

   *$M_I = \{\tfrac{r}{n} + \mathbb{Z} : 0 \le r \le n - 1\}$이다.* [[rational-numbers-field|유리수체]]의 (5)에 의해 $n(q + \mathbb{Z}) = nq + \mathbb{Z}$이고, 몫가군의 (2)에 의해 이것이 $\mathbb{Z}$인 것은 정확히 $nq$가 정수 $k$일 때, 곧 $q = \tfrac{k}{n}$일 때이다. [[division-theorem|나눗셈 정리]]로 $k = nu + r$($0 \le r \le n - 1$)로 쓰면 $\tfrac{k}{n} - \tfrac{r}{n} = u \in \mathbb{Z}$이므로 몫가군의 (2)에 의해 $\tfrac{k}{n} + \mathbb{Z} = \tfrac{r}{n} + \mathbb{Z}$이다. 거꾸로 $n \cdot \tfrac{r}{n} = r$은 정수이다.

   *이 $n$개는 서로 다르다.* $0 \le r < s \le n - 1$이면 $0 < \tfrac{s - r}{n} < 1$이므로 $\tfrac{s}{n} - \tfrac{r}{n}$은 정수가 아니고, 몫가군의 (2)에 의해 $\tfrac{r}{n} + \mathbb{Z} \ne \tfrac{s}{n} + \mathbb{Z}$이다.

   따라서 $\mathbb{Z}$-준동형 $\mathbb{Z}_n \to \mathbb{Q}/\mathbb{Z}$는 $[1]$을 $\tfrac{r}{n} + \mathbb{Z}$($0 \le r \le n - 1$)로 보내는 $n$개이다.
:::

:::exercise[부분가군과 몫가군의 소멸 아이디얼]
$R$가 단위원을 갖는 가환환이고 $N$이 $R$-가군 $M$의 부분가군이라 하자.

1. $a \in \operatorname{Ann}_R(N)$이고 $b \in \operatorname{Ann}_R(M/N)$이면 $ab \in \operatorname{Ann}_R(M)$임을 보여라.
2. $\mathbb{Z}$-가군 $M = \mathbb{Z}_4$와 $N = \{[0], [2]\}$에서 $\operatorname{Ann}_{\mathbb{Z}}(N)$, $\operatorname{Ann}_{\mathbb{Z}}(M/N)$, $\operatorname{Ann}_{\mathbb{Z}}(M)$을 구하고, $\operatorname{Ann}_{\mathbb{Z}}(N) \cap \operatorname{Ann}_{\mathbb{Z}}(M/N) \ne \operatorname{Ann}_{\mathbb{Z}}(M)$임을 보여라.
:::

:::solution
소멸 아이디얼은 [[cyclic-module-and-annihilator|순환 가군과 소멸 아이디얼]]의 것이다.

1. $x \in M$이라 하자. [[quotient-module|몫가군]]의 정의에 의해 $b(x + N) = bx + N$이고, $b$는 $M/N$의 모든 원소를 죽이므로 이것은 영원 $N$이다. 몫가군의 (2)에 의해 $bx \in N$이고, $a$는 $N$의 모든 원소를 죽이므로 $a(bx) = 0_M$이다. [[module|가군]]의 스칼라배의 조건 (i)에 의해 $(ab)x = a(bx) = 0_M$이다. $x$는 아무것이었으므로 $ab \in \operatorname{Ann}_R(M)$이다.

2. [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (2)의 (iv)에 의해 $r[a] = [ra]$이다. 또 [[equivalence-classes-equal-iff-related|두 동치류가 같을 조건]]과 [[congruence-modulo-n|합동 (mod n)]]의 정의에 의해 $[c] = [d]$인 것은 정확히 $4 \mid c - d$일 때이다.

   *$\operatorname{Ann}_{\mathbb{Z}}(M) = 4\mathbb{Z}$.* $M = \mathbb{Z}[1]$이므로 순환 가군과 소멸 아이디얼의 (2)에 의해 $\operatorname{Ann}_{\mathbb{Z}}(M)$은 $r[1] = [r] = [0]$인 $r$ 전체, 곧 $4 \mid r$인 $r$ 전체이다.

   *$\operatorname{Ann}_{\mathbb{Z}}(N) = 2\mathbb{Z}$.* $k[2] = [2k]$는 $k$가 짝수이면 $[0]$, 홀수이면 $[2]$이므로 $N = \mathbb{Z}[2]$이다. 같은 (2)에 의해 $\operatorname{Ann}_{\mathbb{Z}}(N)$은 $[2r] = [0]$, 곧 $4 \mid 2r$인 $r$ 전체이다. $2r = 4k$인 것은 정확히 $r = 2k$일 때이므로 이것은 $2\mathbb{Z}$이다.

   *$\operatorname{Ann}_{\mathbb{Z}}(M/N) = 2\mathbb{Z}$.* 몫가군의 (4)의 (i)에 의해 $M/N$은 $[1] + N$으로 생성되므로, 같은 (2)에 의해 $\operatorname{Ann}_{\mathbb{Z}}(M/N)$은 $r([1] + N) = [r] + N = N$, 곧 $[r] \in N$인 $r$ 전체이다(몫가군의 (2)). $[r] = [0]$이거나 $[r] = [2]$이면 $4 \mid r$이거나 $4 \mid r - 2$이므로 $r$는 짝수이다. 거꾸로 $r = 2s$이면 $[r] = s[2] \in N$이다. 따라서 이것은 $2\mathbb{Z}$이다.

   그러므로 $\operatorname{Ann}_{\mathbb{Z}}(N) \cap \operatorname{Ann}_{\mathbb{Z}}(M/N) = 2\mathbb{Z}$이고, $2 \in 2\mathbb{Z}$이지만 $4 \nmid 2$이므로 $2 \notin 4\mathbb{Z}$이다. 두 집합은 다르다. 1이 말하는 것은 $2 \cdot 2 = 4 \in \operatorname{Ann}_{\mathbb{Z}}(M)$이고, 실제로 그렇다.
:::
