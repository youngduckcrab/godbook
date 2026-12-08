---
written_by: Claude
status: reviewed
sources:
  - ref: macdonald-modern-algebra
    loc: "Intro to Rings 장, Homomorphisms, Polynomial Rings 절의 Homomorphisms 소절, 연습문제 'Isomorphisms and Idempotents', source/main.ptx:11303–11308 — 문제 '멱등인 자기 준동형'과 닮은 발상(출처는 가환환의 멱등원 e 로 환을 Re × R(1 − e) 로 나눈다. 이 문제는 가군의 자기 준동형 φ ∘ φ = φ 로 가군을 Ker φ 와 Ran φ 의 내부 직합으로 나눈다)"
  - ref: macdonald-modern-algebra
    loc: "Bases, Free Modules, Vector Spaces 장, Vector Spaces 절의 Classification Theorem and Rank-Nullity 소절, investigation exe-surjective-dimension 의 풀이, source/main.ptx:15864–15890 — 문제 '자유 가군을 r배로 나눈 몫'과 같은 발상(출처의 풀이는 극대 아이디얼 I 에 대하여 R^m/IR^m 의 기저가 e_i + IR^m 임을 쓴다. 이 문제는 아무 r ∈ R 에서 M/rM 을 R/rR 의 직합으로 쓴다)"
  - ref: macdonald-modern-algebra
    loc: "Group Products 장, Direct Products 절의 Direct Products of Groups 소절, 연습문제 'No Cancellation in Products'(exe-no-group-cancellation-in-products), source/main.ptx:8975–8982 — 문제 '직합에서 한쪽을 지울 수 없는 예'와 같은 발상(출처는 G × H ≅ G 이고 H 가 자명하지 않은 군의 예를 찾게 한다. 이 문제는 ℤ-가군 ℤ[X] 와 ℤ 로 그 예를 만든다)"
  - ref: judson-abstract-algebra
    loc: "13.4절 Exercises, 연습문제 8 (p. 166) — 문제 '직합에서 한쪽을 지울 수 없는 예'와 같은 발상(출처는 유한생성 아벨군에서 G × H ≅ G × K 이면 H ≅ K 임을 보이고, 일반적으로는 그렇지 않은 반례를 들게 한다)"
added: 2026-12-08
---

:::exercise[ℤ[X]²의 기저와 좌표]
$R = \mathbb{Z}[X]$이고 $R^2$를 $R$-가군으로 본다.

1. $(1, X)$, $(X, X^2 + 1)$이 $R^2$의 기저임을 보이고, 이 기저에 관한 $(0, 1)$과 $(X^2, 1)$의 좌표벡터를 구하여라.
2. 정수 $m$에 대하여 $(1, X)$, $(X, X^2 + m)$이 $R^2$의 기저인 것은 정확히 $m = 1$이거나 $m = -1$일 때임을 보여라.
:::

:::solution
[[polynomial-ring|다항식환]]의 (3)의 (iv)에 의해 $R$의 원소가 와야 할 자리의 정수 $m$은 상수 다항식 $\kappa(m)$을 뜻한다. [[free-module-examples|자유 가군의 예]]의 (2)를 $(a, b) = (1, X)$, $(c, d) = (X, X^2 + m)$에 쓴다.

1. $m = 1$이면 $\Delta = 1 \cdot (X^2 + 1) - X \cdot X = 1$이고 $1$은 가역원이므로 두 원소는 $R^2$의 기저이고, $u = \Delta^{-1} = 1$이다. 같은 (2)의 공식으로 $(p, q)$의 좌표벡터는 $\bigl((X^2 + 1)p - Xq,\ q - Xp\bigr)$이다.
   - $(p, q) = (0, 1)$이면 좌표벡터는 $(-X, 1)$이다. 실제로 $-X(1, X) + 1(X, X^2 + 1) = (0, 1)$이다.
   - $(p, q) = (X^2, 1)$이면 좌표벡터는
     $$\bigl(X^4 + X^2 - X,\ 1 - X^3\bigr)$$
     이다. 실제로 첫째 성분은 $X^4 + X^2 - X + X - X^4 = X^2$, 둘째 성분은 $X^5 + X^3 - X^2 + X^2 + 1 - X^5 - X^3 = 1$이다.

2. $\Delta = 1 \cdot (X^2 + m) - X \cdot X = m$이므로 자유 가군의 예의 (2)에 의해 두 원소가 기저인 것은 정확히 상수 다항식 $m$이 $R$의 가역원일 때이다. [[integral-domain|정역]]의 (2)에 의해 $\mathbb{Z}$는 정역이므로 [[degree-of-a-polynomial|다항식의 차수]]의 (7)에 의해 $R$의 가역원은 정확히 $m' \in \mathbb{Z}^{\times}$인 상수 다항식 $\kappa(m')$이고, [[field|가역원과 체]]의 (2)의 (i)에 의해 $\mathbb{Z}^{\times} = \{1, -1\}$이다. 다항식환의 (3)의 (i)에 의해 $\kappa$는 단사이므로 $\kappa(m)$이 가역원인 것은 정확히 $m \in \{1, -1\}$일 때이다.
:::

:::exercise[멱등인 자기 준동형]
$R$가 단위원을 갖는 가환환이고 $M$이 $R$-가군이라 하자.

1. $\varphi : M \to M$이 $\varphi \circ \varphi = \varphi$인 $R$-준동형이면 $\operatorname{Ran} \varphi = \{x \in M : \varphi(x) = x\}$이고, $M$은 $\operatorname{Ker} \varphi$, $\operatorname{Ran} \varphi$의 내부 직합임을 보여라.
2. 거꾸로 $M$이 부분가군 $N$, $N'$의 내부 직합이라 하자. 각 $x \in M$을 그 $N$-성분으로 보내는 함수 $p : M \to M$은 $p \circ p = p$인 $R$-준동형이고 $\operatorname{Ran} p = N$, $\operatorname{Ker} p = N'$임을 보여라.
:::

:::solution
$\operatorname{Ker}$, $\operatorname{Ran}$은 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 것이고, 그 (1)에 의해 둘 다 $M$의 부분가군이다. 내부 직합과 $N$-성분은 [[internal-direct-sum-of-submodules|부분가군의 내부 직합]]의 것이다.

1. *고정점 집합.* $y = \varphi(x)$이면 $\varphi(y) = \varphi(\varphi(x)) = \varphi(x) = y$이다. 거꾸로 $\varphi(x) = x$이면 $x \in \operatorname{Ran} \varphi$이다.

   *내부 직합.* 내부 직합의 (3)을 쓴다. $x \in M$이면 [[module-homomorphism|가군 준동형]]의 (1)에 의해
   $$
   \begin{aligned}
   \varphi\bigl(x - \varphi(x)\bigr) &= \varphi(x) - \varphi(\varphi(x)) \\
   &= 0_M
   \end{aligned}
   $$
   이므로 $x - \varphi(x) \in \operatorname{Ker} \varphi$이고, $x = \bigl(x - \varphi(x)\bigr) + \varphi(x) \in \operatorname{Ker} \varphi + \operatorname{Ran} \varphi$이다. 또 $x \in \operatorname{Ker} \varphi \cap \operatorname{Ran} \varphi$이면 위에서 본 것으로 $x = \varphi(x) = 0_M$이다. 따라서 $\operatorname{Ker} \varphi + \operatorname{Ran} \varphi = M$이고 $\operatorname{Ker} \varphi \cap \operatorname{Ran} \varphi = \{0_M\}$이다.

2. 합 준동형을 $s : N \oplus N' \to M$이라 하면, 내부 직합의 (2)에 의해 $x$를 그 $N$-성분으로 보내는 $\operatorname{pr}_1 \circ s^{-1} : M \to N$은 전사인 $R$-준동형이다. 가군 준동형의 (5)의 (i)에 의해 포함 함수 $N \to M$은 $R$-준동형이고, $p$는 이 둘의 합성이므로 가군 준동형의 (3)에 의해 $R$-준동형이며 $\operatorname{Ran} p = N$이다.

   $y \in N$이면 $y = y + 0_M$이고 $y \in N$, $0_M \in N'$이므로, 내부 직합의 (2)의 (i)의 유일성에 의해 $y$의 $N$-성분은 $y$이고 $p(y) = y$이다. 모든 $x$에서 $p(x) \in N$이므로 $p(p(x)) = p(x)$이다.

   $x \in M$을 $x = y + y'$($y \in N$, $y' \in N'$)으로 쓰면 $p(x) = y$이다. $p(x) = 0_M$이면 $x = y' \in N'$이다. 거꾸로 $x \in N'$이면 $x = 0_M + x$이므로 $p(x) = 0_M$이다. 따라서 $\operatorname{Ker} p = N'$이다.
:::

:::exercise[자유 가군을 r배로 나눈 몫]
$R$가 단위원을 갖는 가환환이고 $n$이 자연수이며, $R$-가군 $M$에 길이 $n$인 기저 $\mathcal{B} = b_1, \dots, b_n$이 있다고 하자. $r \in R$이다.

1. $M/rM \cong \bigoplus_{i=1}^{n} R/rR$임을 보여라.
2. $\mathbb{Z}$-가군 $\mathbb{Z}^3/6\mathbb{Z}^3$의 소멸 아이디얼이 $6\mathbb{Z}$임을 보여라.
:::

:::solution
$rM$은 [[sum-and-intersection-of-submodules|부분가군의 합과 교집합]]의 것이고 그 (3)의 (i)에 의해 부분가군이다. $R$를 $R$-가군으로 보면 같은 이유로 $rR$은 $R$의 부분가군이다. 직합은 [[direct-sum-of-modules|가군의 유한 직합]]의 것이고, 그 (3)에 의해 $R^n$은 직합 $\bigoplus_{i=1}^{n} R$와 같은 $R$-가군이다.

1. *$M/rM \cong R^n/rR^n$.* [[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 (3)에 의해 좌표 동형사상 $C_{\mathcal{B}} : R^n \to M$은 동형사상이다. [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 (5)에 의해 $C_{\mathcal{B}}$가 전사이므로 $C_{\mathcal{B}}(rR^n) = rM$이다. [[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]]의 (4)의 (ii)에 의해 $R^n/rR^n \cong M/rM$이다.

   *$rR^n = \bigoplus_{i=1}^{n} rR$.* 직합의 (7)에 의해 오른쪽은 모든 성분이 $rR$에 속하는 $x \in R^n$ 전체이다. $x = ry$($y \in R^n$)이면 모든 $k$에서 $x_k = ry_k \in rR$이다. 거꾸로 모든 $k$에서 $x_k \in rR$이면, [[finite-preimages-lemma|유한 개의 존재를 하나의 열로 모으기]]의 (1)에 의해 모든 $k$에서 $x_k = ry_k$인 $R$의 원소의 열 $y_1, \dots, y_n$이 있다. 이 열은 $R^n$의 원소 $y$이고 $x = ry$이다.

   *마무리.* 직합의 (8)을 모든 $i$에서 $M_i = R$, $N_i = rR$에 쓰면 $R^n/rR^n \cong \bigoplus_{i=1}^{n} R/rR$이다. [[module-homomorphism|가군 준동형]]의 (4)의 (iii)으로 두 동형을 이으면 $M/rM \cong \bigoplus_{i=1}^{n} R/rR$이다.

2. 가군의 일차독립과 기저의 (5)에 의해 $\mathbb{Z}^3$에는 길이 $3$인 기저 $e_1, e_2, e_3$이 있으므로, 1에 의해 $\mathbb{Z}^3/6\mathbb{Z}^3 \cong \bigoplus_{i=1}^{3} \mathbb{Z}/6\mathbb{Z}$이다. [[cyclic-module-and-annihilator|순환 가군과 소멸 아이디얼]]의 (6)의 (iii)에 의해 동형인 가군의 소멸 아이디얼은 같다. 순환 가군과 소멸 아이디얼의 (5)에 의해 $\operatorname{Ann}_{\mathbb{Z}}(\mathbb{Z}/6\mathbb{Z}) = 6\mathbb{Z}$이므로, 직합의 (11)에 의해
   $$
   \begin{aligned}
   &\operatorname{Ann}_{\mathbb{Z}}\Bigl(\bigoplus_{i=1}^{3} \mathbb{Z}/6\mathbb{Z}\Bigr) \\
   &\quad = 6\mathbb{Z} \cap 6\mathbb{Z} \cap 6\mathbb{Z} = 6\mathbb{Z}
   \end{aligned}
   $$
   이다.
:::

:::exercise[몫이 자유 가군이면 갈라진다]
$R$가 단위원을 갖는 가환환이고 $N$이 $R$-가군 $M$의 부분가군이며, $k$가 $0$ 이상인 정수이고 몫가군 $M/N$에 길이 $k$인 기저 $z_1, \dots, z_k$가 있다고 하자.

1. 모든 $j$에서 $y_j + N = z_j$인 $M$의 원소의 열 $y_1, \dots, y_k$가 있음을 보이고, $P = \operatorname{span}_R(y_1, \dots, y_k)$로 두면 $y_1, \dots, y_k$가 $P$의 기저임을 보여라.
2. $M$은 $N$, $P$의 내부 직합이고 $M \cong N \oplus R^k$임을 보여라.
3. $\mathbb{Z}$-가군 $\mathbb{Z}$는 $2\mathbb{Z}$와 어떤 부분가군 $P$의 내부 직합도 아님을 보여라.
:::

:::solution
$\pi_N : M \to M/N$은 [[quotient-module|몫가군]]의 표준 준동형이고, 몫가군의 (3)에 의해 전사인 $R$-준동형이며 $\operatorname{Ker} \pi_N = N$이다. 일차독립과 기저는 [[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 것, 내부 직합은 [[internal-direct-sum-of-submodules|부분가군의 내부 직합]]의 것이다.

1. $\pi_N$이 전사이므로 모든 $z_j$는 상 $\pi_N(M)$에 든다. [[finite-preimages-lemma|유한 개의 존재를 하나의 열로 모으기]]의 (3)의 (i)에 의해 모든 $j$에서 $\pi_N(y_j) = z_j$, 곧 $y_j + N = z_j$인 열 $y_1, \dots, y_k$가 있다. 열 $\pi_N(y_1), \dots, \pi_N(y_k)$는 $z_1, \dots, z_k$로서 일차독립이므로, 일차독립과 기저의 (6)의 (i)에 의해 $y_1, \dots, y_k$는 일차독립이다. 이 열은 $P$를 생성하므로 일차독립과 기저의 (7)에 의해 $P$의 기저이다. ($k = 0$이면 $P = \{0_M\}$이고 빈 열이 그 기저이다.)

2. 내부 직합의 (3)을 쓴다.

   *$N + P = M$.* $x \in M$이면 $z_1, \dots, z_k$가 $M/N$을 생성하므로 $\pi_N(x) = \sum_{j=1}^{k} r_j z_j$인 $r \in R^k$가 있다. $y = \sum_{j=1}^{k} r_j y_j \in P$로 두면 [[module-homomorphism|가군 준동형]]의 (1)에 의해 $\pi_N(x - y) = \pi_N(x) - \sum_{j=1}^{k} r_j z_j = 0$이므로 $x - y \in \operatorname{Ker} \pi_N = N$이다. 따라서 $x = (x - y) + y \in N + P$이다.

   *$N \cap P = \{0_M\}$.* $x = \sum_{j=1}^{k} r_j y_j \in N$이면 $0 = \pi_N(x) = \sum_{j=1}^{k} r_j z_j$이므로 $z_1, \dots, z_k$가 일차독립이어서 모든 $r_j = 0$이고 $x = 0_M$이다.

   *동형.* 내부 직합의 (2)의 (iii)에 의해 합 준동형 $N \oplus P \to M$은 동형사상이다. 1과 일차독립과 기저의 (1)에 의해 $R^k \cong P$이므로 $P \cong R^k$인 동형사상 $g$가 있다([[module-homomorphism|가군 준동형]]의 (4)의 (iii)). [[direct-sum-of-modules|가군의 유한 직합]]의 (6)을 $N$의 항등함수와 $g$에 쓰면 $N \oplus P \cong N \oplus R^k$이고, 가군 준동형의 (4)의 (iii)으로 이으면 $M \cong N \oplus R^k$이다.

3. $\mathbb{Z}$가 $2\mathbb{Z}$, $P$의 내부 직합이라 하자. $p \in P$이면 $2p \in 2\mathbb{Z}$이고 $2p \in P$이므로 $2p \in 2\mathbb{Z} \cap P = \{0\}$이고, $p = 0$이다. 따라서 $P = \{0\}$이고 $\mathbb{Z} = 2\mathbb{Z} + \{0\} = 2\mathbb{Z}$가 된다. 그런데 $1$은 짝수가 아니므로 $1 \notin 2\mathbb{Z}$이다. 모순이다. 몫 $\mathbb{Z}/2\mathbb{Z}$는 [[quotient-module|몫가군]]의 (7)의 (ii)에 의해 $\mathbb{Z}_2$이고 [[free-module-examples|자유 가군의 예]]의 (3)에 의해 자유 가군이 아니므로, 이 예는 1–2의 가정에 어긋나지 않는다.
:::

:::exercise[직합에서 한쪽을 지울 수 없는 예]
$\mathbb{Z}[X]$를 덧셈군으로 보아 $\mathbb{Z}$-가군으로 보자.

1. 각 $(f, c) \in \mathbb{Z}[X] \oplus \mathbb{Z}$를 $Xf + c$로 보내는 함수 $\psi : \mathbb{Z}[X] \oplus \mathbb{Z} \to \mathbb{Z}[X]$가 동형사상임을 보여라. 여기서 $c$는 상수 다항식 $\kappa(c)$이다.
2. $\mathbb{Z}[X] \oplus \mathbb{Z} \cong \mathbb{Z}[X] \oplus \{0\}$이지만 $\mathbb{Z} \not\cong \{0\}$임을 보여라. 여기서 $\{0\}$은 영가군이다.
:::

:::solution
[[polynomial-ring|다항식환]]의 정의에 의해 두 다항식이 같은 것은 정확히 모든 계수가 같을 때이다. 직합은 [[direct-sum-of-modules|가군의 유한 직합]]의 것이고, 그 (1)에 의해 덧셈은 성분마다 한다.

1. *준동형.* 다항식환의 (1)과 (3)의 (i)에 의해
   $$
   \begin{aligned}
   &X(f + f') + \kappa(c + c') \\
   &\quad = \bigl(Xf + \kappa(c)\bigr) \\
   &\qquad + \bigl(Xf' + \kappa(c')\bigr)
   \end{aligned}
   $$
   이므로 $\psi$는 덧셈군의 군 준동형이고, [[module-homomorphism|가군 준동형]]의 (7)의 (i)에 의해 $\mathbb{Z}$-준동형이다.

   *계수.* 다항식환의 (4)의 (i)과 (3)에 의해
   $$
   \begin{aligned}
   \operatorname{coef}_0\bigl(Xf + \kappa(c)\bigr) &= c, \\
   \operatorname{coef}_n\bigl(Xf + \kappa(c)\bigr) &= \operatorname{coef}_{n-1}(f)
   \end{aligned}
   $$
   이다($n \ge 1$). 첫 줄은 $\operatorname{coef}_0(Xf) = 0$이기 때문이고, 계수를 취하는 사상은 다항식환의 (2)에 의해 덧셈을 지킨다.

   *단사.* $\psi(f, c) = 0$이면 위 식에서 $c = 0$이고 모든 $n \ge 0$에서 $\operatorname{coef}_n(f) = 0$이므로 $(f, c) = 0$이다. [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 (3)에 의해 $\psi$는 단사이다.

   *전사.* $g \in \mathbb{Z}[X]$라 하자. $0$ 이상인 모든 $n$에서 계수가 $\operatorname{coef}_{n+1}(g)$인 함수 $f$는, $g$의 계수가 어떤 $N$보다 큰 차수에서 $0$이므로 $N$보다 큰 차수에서 계수가 $0$이고, 따라서 다항식이다. $c = \operatorname{coef}_0(g)$로 두면 위 식에 의해 $Xf + \kappa(c)$와 $g$는 모든 계수가 같으므로 $\psi(f, c) = g$이다.

2. 직합의 (9)의 (iii)으로 영가군인 둘째 인자를 빼고 직합의 (2)를 쓰면 $\mathbb{Z}[X] \oplus \{0\} \cong \mathbb{Z}[X]$이다. 1과 [[module-homomorphism|가군 준동형]]의 (4)의 (iii)에 의해 $\mathbb{Z}[X] \oplus \mathbb{Z} \cong \mathbb{Z}[X] \oplus \{0\}$이다. 한편 동형사상은 전단사인데 $\mathbb{Z}$에는 서로 다른 두 원소 $0$, $1$이 있고 $\{0\}$의 원소는 하나뿐이므로 $\mathbb{Z} \to \{0\}$인 단사 함수는 없다. 따라서 $\mathbb{Z} \not\cong \{0\}$이다.
:::

:::exercise[자유 가군의 직합 인자]
$R$가 단위원을 갖는 가환환이고 $M$, $M'$이 $R$-가군이라 하자.

1. $M \oplus M'$이 유한생성 가군이면 $M$과 $M'$도 유한생성 가군임을 보여라.
2. $D$가 정역이고 $M$, $M'$이 $D$-가군이며 $M \oplus M' \cong D^n$, $M \cong D^a$이고 $M'$이 자유 가군이라 하자($n$, $a$는 $0$ 이상인 정수). 그러면 $a \le n$이고 $M' \cong D^{n-a}$임을 보여라.
:::

:::solution
직합, 포함 $\iota_k$, 사영 $\operatorname{pr}_k$는 [[direct-sum-of-modules|가군의 유한 직합]]의 것이다.

1. 직합의 (4)에 의해 $\operatorname{pr}_1 : M \oplus M' \to M$과 $\operatorname{pr}_2 : M \oplus M' \to M'$은 전사인 $R$-준동형이다. [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 (4)에 의해 유한생성 가군에서 나가는 전사 준동형의 과녁은 유한생성 가군이므로 $M$과 $M'$은 유한생성 가군이다.

2. 자유 계수는 [[rank-of-free-module-over-a-domain|정역 위 자유 가군의 자유 계수]]의 것이다. $M'$의 자유 계수를 $b$라 하자. 자유 계수의 (4)의 (i)에 의해 $M \cong D^a$이므로 $M$은 자유 계수가 $a$인 자유 가군이고, (4)의 (iii)에 의해 $M \oplus M'$은 자유 계수가 $a + b$인 자유 가군이다. (4)의 (ii)에 의해 $D^n$도 자유 계수가 $a + b$이고, (4)의 (i)에 의해 $D^n$의 자유 계수는 $n$이므로 $n = a + b$이다. $b \ge 0$이므로 $a \le n$이고, (4)의 (i)에 의해 $M' \cong D^b = D^{n-a}$이다.
:::
