---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-17
---

:::exercise[$\mathbb{Z}_5$의 지표 $\lambda_2$의 값과 거듭제곱]
$G = \mathbb{Z}_5$라 하고, $\lambda_k$는 모든 정수 $j$에서 $\lambda_k([j]) = \omega_5^{jk}$인 $G$의 1차원 지표라 하자.

1. $\lambda_2([0]), \dots, \lambda_2([4])$를 각각 $0 \le r \le 4$인 $\omega_5^r$의 꼴로 써라.
2. $\overline{\lambda_2}$를 $0 \le k \le 4$인 $\lambda_k$로 써라.
3. 군 $\widehat{G}$에서 $\lambda_2^3 = \lambda_1$임을 보이고, $\lambda_2$가 $\widehat{G}$의 생성원임을 보여라.
:::

:::solution
$\omega = \omega_5$로 쓴다. [[roots-of-unity|1 의 거듭제곱근]]의 (2)에 의해 $\omega \ne 0$이고 $\operatorname{ord}(\omega) = 5$이므로, [[order-of-an-element|원소의 위수]]의 (3)에 의해 정수 $k$, $l$에서 $\omega^k = \omega^l$인 것은 정확히 $k \equiv l \pmod 5$일 때이다.

**1.** $\lambda_2([j]) = \omega^{2j}$이다. $j = 0, 1, 2, 3, 4$이면 $2j$는 $0, 2, 4, 6, 8$이고, $6 \equiv 1$, $8 \equiv 3 \pmod 5$이므로 값은 차례로
$$
\omega^0, \quad \omega^2, \quad \omega^4, \quad \omega^1, \quad \omega^3
$$
이다.

**2.** [[dual-group-examples|지표군의 예]]의 (1)의 (ii)에 의해 $\overline{\lambda_2} = \lambda_{-2}$이고, $5 \mid -2 - 3$이므로 같은 (ii)에 의해 $\lambda_{-2} = \lambda_3$이다. 곧 $\overline{\lambda_2} = \lambda_3$이다. 1과 같이 계산하면 $\lambda_3$의 값은 $\omega^0, \omega^3, \omega^1, \omega^4, \omega^2$이고, 1의 값과 지수의 합이 $5$의 배수이다.

**3.** [[dual-group-of-finite-abelian-group|유한 아벨군의 지표군]]의 (4)에 의해 군 $\widehat{G}$에서의 거듭제곱 $\lambda_2^3$은 모든 $g \in G$에서 $\lambda_2^3(g) = \lambda_2(g)^3$인 함수이다. 정수 $j$에서 [[power-of-a-complex-number|복소수의 거듭제곱]]의 (3)의 (ii)에 의해
$$
\lambda_2^3([j]) = (\omega^{2j})^3 = \omega^{6j} = \omega^{j}
$$
이다. 마지막 등호는 $6j - j = 5j$가 $5$의 배수이기 때문이다. 따라서 $\lambda_2^3 = \lambda_1$이다.

지표군의 예의 (1)의 (iii)에 의해 $\widehat{G} = \langle \lambda_1 \rangle$이다. $\lambda_1 = \lambda_2^3 \in \langle \lambda_2 \rangle$이고 $\langle \lambda_2 \rangle$는 $\widehat{G}$의 부분군이므로, [[cyclic-subgroup|순환 부분군]]의 (2)에 의해 $\widehat{G} = \langle \lambda_1 \rangle \subseteq \langle \lambda_2 \rangle \subseteq \widehat{G}$이다. 따라서 $\widehat{G} = \langle \lambda_2 \rangle$이고, 순환 부분군의 (6)의 뜻으로 $\lambda_2$는 $\widehat{G}$의 생성원이다.
:::

:::exercise[$\mathbb{Z}_2 \times \mathbb{Z}_2$의 부분군 하나의 지시함수의 전개]
$G = \mathbb{Z}_2 \times \mathbb{Z}_2$라 하고 $\theta_{a,b}$($a, b \in \{0, 1\}$)를 [[dual-group-examples|지표군의 예]]의 (4)의 지표라 하자. $H = \{([0], [0]), ([1], [0])\}$로 두고, $f \in \mathbb{C}^G$를 $H$의 원소에서 $1$, 나머지 두 원소에서 $0$인 함수라 하자. [[detecting-elements-with-characters|지표로 원소 골라내기]]의 (3)의 계수 $c_{\theta_{a,b}}$를 모두 구하고, $f$를 $\theta_{a,b}$들의 일차결합으로 써라.
:::

:::solution
$e = ([0], [0])$, $h = ([1], [0])$으로 쓴다. 지표군의 예의 (4)의 (i)에 의해 $\theta_{a,b}(e) = 1$이고 $\theta_{a,b}(h) = (-1)^{a}(-1)^{0} = (-1)^a$이다. 이 값은 실수인 복소수이므로 [[complex-conjugate|켤레복소수]]의 (4)에 의해 켤레가 자기 자신이다. $G$의 원소는 $4$개이고($|G| = 2 \cdot 2$, [[external-direct-product|외부 직곱]]의 (3)) $f$는 $H$ 밖에서 $0$이므로, [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (7)의 (iii)에 의해 $G$ 위의 합은 $H$ 위의 합이고
$$
\begin{aligned}
c_{\theta_{a,b}} &= \frac14\bigl(\theta_{a,b}(e) + \theta_{a,b}(h)\bigr) \\
&= \frac{1 + (-1)^a}{4}
\end{aligned}
$$
이다. 따라서
$$
c_{\theta_{0,0}} = c_{\theta_{0,1}} = \frac12, \qquad c_{\theta_{1,0}} = c_{\theta_{1,1}} = 0
$$
이고, 지표로 원소 골라내기의 (3)에 의해 $\mathbb{C}^G$에서
$$
f = \frac12\,\theta_{0,0} + \frac12\,\theta_{0,1}
$$
이다.

*검산.* $\theta_{0,0}(([j], [k])) + \theta_{0,1}(([j], [k])) = 1 + (-1)^k$이므로 오른쪽의 값은 $k$가 짝수이면 $1$, 홀수이면 $0$이다. $G$의 원소 $([j], [k])$($0 \le j, k \le 1$) 가운데 $k = 0$인 것은 정확히 $H$의 두 원소이므로, 오른쪽은 $H$에서 $1$, 나머지에서 $0$이고 $f$와 같다.
:::

:::exercise[부분군 위에서 더한 지표의 값]
$G$를 유한 아벨군, $H$를 $G$의 부분군, $\lambda \in \widehat{G}$라 하자. 다음을 보여라.
$$
\begin{aligned}
&\sum_{h \in H} \lambda(h) \\
&\quad = \begin{cases} \iota(|H|) & (\text{모든 } h \in H \text{에서} \\ & \quad \lambda(h) = 1), \\ 0 & (\text{그렇지 않을 때}) \end{cases}
\end{aligned}
$$
또 앞 문제의 $G$, $H$에서 모든 $h \in H$에서 값이 $1$인 $\theta_{a,b}$를 모두 구하라.
:::

:::solution
[[subgroup|부분군]]의 (7), (8)에 의해 $H$는 유한 아벨군이다. $\lambda$를 $H$로 제한한 함수를 $\lambda_H \in \mathbb{C}^H$라 하자. 부분군의 (1)에 의해 $H$의 항등원은 $G$의 항등원 $e$이고 그 (3)에 의해 $H$ 안의 곱은 $G$의 곱이므로, [[dual-group-of-finite-abelian-group|유한 아벨군의 지표군]]의 (3)의 (i)과 [[linear-characters|1차원 지표]]의 (1)에 의해 $\lambda_H(e) = \lambda(e) = 1$이고 $h, h' \in H$에서 $\lambda_H(hh') = \lambda(h)\lambda(h') = \lambda_H(h)\lambda_H(h')$이다. 1차원 지표의 (1)에 의해 $\lambda_H$는 $H$의 1차원 지표, 곧 $\lambda_H \in \widehat{H}$이다.

[[orthogonality-of-characters-of-abelian-groups|아벨군의 지표의 직교 관계]]의 (1)을 군 $H$와 $\lambda_H$에 쓰면
$$
\begin{aligned}
\sum_{h \in H} \lambda(h) &= \sum_{h \in H} \lambda_H(h) \\
&= \begin{cases} \iota(|H|) & (\lambda_H = u_H), \\ 0 & (\lambda_H \ne u_H) \end{cases}
\end{aligned}
$$
이다. $\lambda_H = u_H$인 것은 정확히 모든 $h \in H$에서 $\lambda(h) = 1$일 때이므로 원하는 식이 나온다.

앞 문제의 $H = \{([0], [0]), ([1], [0])\}$에서 $\theta_{a,b}(([1], [0])) = (-1)^a$이므로($\theta_{a,b}(([0], [0])) = 1$은 늘 성립한다), 조건을 만족하는 것은 $a = 0$인 $\theta_{0,0}$과 $\theta_{0,1}$이다. 위의 식에 의해 이 둘에서는 $\sum_{h \in H} \theta_{a,b}(h) = 2$이고, $\theta_{1,0}$, $\theta_{1,1}$에서는 $1 + (-1) = 0$이다. 앞 문제의 계수 $c_{\theta_{a,b}} = \frac14 \sum_{h \in H}\theta_{a,b}(h)$가 $\frac12$이나 $0$이 된 것이 이 때문이다.
:::

:::exercise[생성원에서의 값과 다른 원소에서의 값]
1. $G$가 유한 순환군이고 $a$가 그 생성원이라 하자. $\lambda, \lambda' \in \widehat{G}$이고 $\lambda(a) = \lambda'(a)$이면 $\lambda = \lambda'$임을 보여라.
2. $G = \mathbb{Z}_4$에서 $\lambda([2]) = \lambda'([2])$이지만 $\lambda \ne \lambda'$인 $\lambda, \lambda' \in \widehat{G}$를 하나 찾아라. 1의 가정 가운데 무엇이 성립하지 않는가?
:::

:::solution
**1.** $g \in G$라 하자. $G = \langle a \rangle$이므로 [[cyclic-subgroup|순환 부분군]]의 정의에 의해 $g = a^k$인 정수 $k$가 있다. [[dual-group-of-finite-abelian-group|유한 아벨군의 지표군]]의 (3)의 (ii)에 의해
$$
\begin{aligned}
\lambda(g) &= \lambda(a^k) = \lambda(a)^k = \lambda'(a)^k \\
&= \lambda'(a^k) = \lambda'(g)
\end{aligned}
$$
이다. $g$가 아무 원소였으므로 $\lambda = \lambda'$이다.

**2.** [[dual-group-examples|지표군의 예]]의 (2)의 표에서 $\lambda_0([2]) = 1$이고 $\lambda_2([2]) = 1$이므로 $\lambda = \lambda_0$, $\lambda' = \lambda_2$로 두면 $\lambda([2]) = \lambda'([2])$이다. 그러나 $\lambda_0([1]) = 1 \ne -1 = \lambda_2([1])$이므로 $\lambda_0 \ne \lambda_2$이다.

1의 가정 가운데 성립하지 않는 것은 "$[2]$가 생성원"이라는 것이다. 순환 부분군의 (5)와 [[power-in-a-group|군의 거듭제곱]]의 (7)에 의해 $\langle [2] \rangle = \{n \cdot [2] : n \in \mathbb{Z}\}$이고 $n \cdot [2] = [2n]$이다. $[2n] = [1]$이면 $2n - 1 = 4c$인 정수 $c$가 있어 홀수 $2n - 1$이 짝수 $2(2c)$가 되므로 어긋난다([[even-and-odd|짝수와 홀수]]). 따라서 $[1] \notin \langle [2] \rangle$이고 $\langle [2] \rangle \ne \mathbb{Z}_4$이다. 군 $\mathbb{Z}_4$ 자신은 $[1]$이 생성하는 순환군이고(순환 부분군의 (5)), 생성원 $[1]$에서는 네 지표의 값 $1, i, -1, -i$가 서로 다르다.
:::

:::exercise[제곱근의 개수를 세는 지표의 합]
$G$를 유한 아벨군이라 하고, $a \in G$마다 $Q_a = \{x \in G : x^2 = a\}$, $N(a) = |Q_a|$로 두자. $R$을 $G$의 실수값 지표 전체의 집합이라 하자.

1. 모든 $a \in G$에서 $\iota(N(a)) = \sum_{\lambda \in R} \lambda(a)$임을 보여라.
2. $N(e) = |R|$임을 보이고, $|G|$가 홀수이면 모든 $a \in G$에서 $N(a) = 1$임을 보여라.
3. $G = \mathbb{Z}_8$(덧셈 표기이므로 $x^2$는 $2 \cdot x$이다)에서 $N([j])$를 모든 정수 $j$에서 구하라.
:::

:::solution
**1.** [[detecting-elements-with-characters|지표로 원소 골라내기]]의 (2)를 $X = G$, $p(x) = x^2$, 모든 $x$에서 $t(x) = 1$로 두고 쓰면 $X_a = Q_a$이고
$$
\begin{aligned}
\sum_{x \in Q_a} 1 &= \frac{1}{|G|} \sum_{\lambda \in \widehat{G}} \overline{\lambda(a)} \\
&\qquad \cdot \sum_{x \in G} \lambda(x^2)
\end{aligned}
$$
이다. 왼쪽은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (4)의 (iii)과 [[complex-finite-sum|복소수의 유한 합]]의 (10)에 의해 $\iota(N(a))$이다.

$\lambda \in \widehat{G}$라 하자. [[dual-group-of-finite-abelian-group|유한 아벨군의 지표군]]의 (3)의 (ii)와 (4)에 의해 $\lambda(x^2) = \lambda(x)^2 = \lambda^2(x)$이고 $\lambda^2 \in \widehat{G}$이다. [[orthogonality-of-characters-of-abelian-groups|아벨군의 지표의 직교 관계]]의 (1)을 $\lambda^2$에 쓰면 $\sum_{x \in G} \lambda(x^2)$는 $\lambda^2 = u_G$이면 $\iota(|G|)$, 아니면 $0$이다. [[real-valued-characters-of-abelian-groups|실수값 지표]]의 (1)에 의해 $\lambda^2 = u_G$인 것은 정확히 $\lambda \in R$일 때이고, 그때 $\overline{\lambda} = \lambda$이다. 따라서 $\widehat{G} - R$ 위에서는 합의 항이 $0$이어서 아벨군 값의 유한집합 위의 합의 (7)의 (iii)에 의해
$$
\begin{aligned}
\iota(N(a)) &= \frac{1}{|G|} \sum_{\lambda \in R} \overline{\lambda(a)}\,\iota(|G|) \\
&= \sum_{\lambda \in R} \lambda(a)
\end{aligned}
$$
이다.

**2.** 지표군의 (3)의 (i)에 의해 모든 $\lambda$에서 $\lambda(e) = 1$이므로 1에 의해 $\iota(N(e)) = \sum_{\lambda \in R} 1 = \iota(|R|)$이고, $\iota$가 단사이므로([[complex-field|복소수체]]의 (2)) $N(e) = |R|$이다. $|G|$가 홀수이면 실수값 지표의 (4)에 의해 $R = \{u_G\}$이므로 1에 의해 $\iota(N(a)) = u_G(a) = 1$이고 $N(a) = 1$이다.

**3.** $G = \mathbb{Z}_8$이고 $8 = 2 \cdot 4$이므로 [[dual-group-examples|지표군의 예]]의 (1)의 (iv)에 의해 $R = \{\lambda_0, \lambda_4\}$이고 $\lambda_4([j]) = (-1)^j$이다. 1에 의해
$$
\iota(N([j])) = 1 + (-1)^j
$$
이므로 $j$가 짝수이면 $N([j]) = 2$, 홀수이면 $N([j]) = 0$이다.

*검산.* [[power-in-a-group|군의 거듭제곱]]의 (7)에 의해 $2 \cdot [x] = [2x]$이다. $x = 0, \dots, 7$에서 $2x$를 $8$로 나눈 나머지는 $0, 2, 4, 6, 0, 2, 4, 6$이므로 $[0], [2], [4], [6]$은 각각 두 번, 홀수 꼴의 원소는 한 번도 나오지 않는다.
:::

:::exercise[지표의 제곱을 더한 합]
[[orthogonality-of-characters-of-abelian-groups|아벨군의 지표의 직교 관계]]의 (2)는 $g \ne e$이면 $\sum_{\lambda \in \widehat{G}} \lambda(g) = 0$이라는 것이다.

1. 유한 아벨군 $G$와 $g \in G$에서 $\sum_{\lambda \in \widehat{G}} \lambda(g)^2$을 구하라.
2. $g \ne e$인데 $\sum_{\lambda \in \widehat{G}} \lambda(g)^2 \ne 0$인 유한 아벨군 $G$와 $g$를 하나 들어라.
:::

:::solution
**1.** [[dual-group-of-finite-abelian-group|유한 아벨군의 지표군]]의 (3)의 (ii)에 의해 모든 $\lambda \in \widehat{G}$에서 $\lambda(g)^2 = \lambda(g^2)$이다. 직교 관계의 (2)를 원소 $g^2$에 쓰면
$$
\begin{aligned}
\sum_{\lambda \in \widehat{G}} \lambda(g)^2 &= \sum_{\lambda \in \widehat{G}} \lambda(g^2) \\
&= \begin{cases} \iota(|G|) & (g^2 = e), \\ 0 & (g^2 \ne e) \end{cases}
\end{aligned}
$$
이다.

**2.** $G = \mathbb{Z}_2 \times \mathbb{Z}_2$, $g = ([1], [0])$이라 하자. $g \ne ([0], [0])$이고, 덧셈 표기로 $g^2$은 $g + g = ([2], [0]) = ([0], [0])$이다. 1에 의해 합은 $\iota(4) \ne 0$이다. 직접 계산해도 [[dual-group-examples|지표군의 예]]의 (4)의 (i)에 의해 $\theta_{a,b}(g) = (-1)^a$이고 그 제곱은 모두 $1$이므로 합은 $4$이다.

따라서 직교 관계의 (2)에서 $\lambda(g)$를 $\lambda(g)^2$으로 바꾼 식은 일반적으로 성립하지 않는다. 그 식은 정확히 $g^2 \ne e$인 $g$에서만 $0$이다. 예컨대 $\mathbb{Z}_3$에서는 $g = [1]$, $[2]$이면 $g + g = [2]$, $[4]$이고 $2$와 $4$는 $3$의 배수가 아니어서 $g + g \ne [0]$이므로 $\lambda(g)^2$의 합도 $0$이다.
:::
