---
written_by: Claude
status: reviewed
sources:
  - ref: stacks-project-algebra
    loc: "Noetherian rings 절, lemma-surjective-endo-noetherian-ring-is-iso(태그 06RN), algebra.tex:6225–6237 — 문제 '전사인 환 자기준동형'의 1은 이 보조정리와 같은 진술이고, 핵의 오름차순 열을 쓰는 발상도 같다"
  - ref: stacks-project-algebra
    loc: "Open and closed subsets of spectra 절, lemma-ideal-is-squared-union-connected(태그 00EH)의 (1), algebra.tex:3928–3944 — 문제 '제곱해도 그대로인 유한생성 아이디얼'의 1과 같은 진술이고, 나카야마 보조정리로 제곱해도 그대로인 원소를 얻는 발상도 같다"
added: 2026-12-29
---

:::exercise[12를 품지 않는 ℤ의 아이디얼]
환 $\mathbb{Z}$의 아이디얼 $I$로서 $12 \notin I$인 것 전체의 집합을 $\mathcal{S}$라 하자.

1. 포함관계에 관한 $\mathcal{S}$의 극대 원소를 모두 구하여라. $\mathcal{S}$에 가장 큰 원소, 곧 $\mathcal{S}$의 모든 원소를 포함하는 $\mathcal{S}$의 원소가 있는가?
2. $R$이 극대 조건을 갖는 가환환이고 $a \in R$이며 $J$가 $a \notin J$인 $R$의 아이디얼이라 하자. $J \subseteq Q$, $a \notin Q$인 아이디얼 $Q$로서, $Q \subseteq K$, $Q \ne K$인 모든 아이디얼 $K$가 $a$를 품는 것이 있음을 보여라.
3. 2의 $Q$에 대하여, $Q = K \cap L$인 아이디얼 $K$, $L$이 있으면 $K = Q$이거나 $L = Q$임을 보여라.
:::

:::solution
**1.** [[ideal|아이디얼]]의 (7)에 의해 $\mathbb{Z}$의 아이디얼은 $0$ 이상인 정수 $n$에 대한 $n\mathbb{Z}$이고, $n\mathbb{Z} \in \mathcal{S}$인 것은 정확히 $n \nmid 12$일 때이다. 답은
$$
8\mathbb{Z}, \quad 9\mathbb{Z}, \quad p\mathbb{Z} \ (p \ge 5 \text{인 소수})
$$
이다. 이 목록에 나온 $8$, $9$, $p$를 "목록의 수"라 하자.

*$\mathcal{S}$의 원소는 모두 목록의 아이디얼에 포함된다.* $n\mathbb{Z} \in \mathcal{S}$라 하자. $n = 0$이면 $\{0\} \subseteq 8\mathbb{Z}$이다. $n \ge 1$이고 목록의 수가 하나도 $n$을 나누지 않는다면, [[fundamental-theorem-of-arithmetic|산술의 기본 정리]]의 (1)에 의해 $n = 2^a 3^b$이고 $0 \le a \le 2$, $0 \le b \le 1$이므로 $n \mid 12$가 되어 모순이다. 따라서 목록의 어떤 수 $d$가 $n$을 나누고 $n\mathbb{Z} \subseteq d\mathbb{Z}$이다.

*목록의 아이디얼은 $\mathcal{S}$의 극대 원소이다.* $d$가 목록의 수이면 $d \nmid 12$이므로 $d\mathbb{Z} \in \mathcal{S}$이다. $d$보다 작은 $d$의 양의 약수는 $d = 8$이면 $1, 2, 4$, $d = 9$이면 $1, 3$, $d = p$이면 $1$이고, 모두 $12$를 나눈다. $d\mathbb{Z} \subseteq k\mathbb{Z} \in \mathcal{S}$($k \ge 0$)이면 $k \mid d$이고 $k \nmid 12$이므로 $k = d$이다.

*다른 극대 원소는 없다.* $N$이 $\mathcal{S}$의 극대 원소이면 $N$은 목록의 아이디얼 $d\mathbb{Z}$에 포함되고, $d\mathbb{Z} \in \mathcal{S}$이므로 $N = d\mathbb{Z}$이다.

가장 큰 원소는 없다. 있다면 그 아이디얼은 $8$과 $9$를 품으므로 $9 - 8 = 1$을 품고, 따라서 $12$를 품는다. 극대 원소는 이렇게 끝없이 많을 수 있다.

**2.** $a$를 품지 않는 $R$의 아이디얼 전체의 집합을 $\mathcal{T}$라 하면 $J \in \mathcal{T}$이다. [[maximal-condition-on-submodules|극대 조건을 갖는 가군과 환]]의 (6)을 $M = R$에 쓰면 $J \subseteq Q$인 $\mathcal{T}$의 극대 원소 $Q$가 있다. $Q \subseteq K$, $Q \ne K$인 아이디얼 $K$는 $\mathcal{T}$에 속할 수 없으므로 $a \in K$이다.

**3.** $K \ne Q$이고 $L \ne Q$라 하자. $Q = K \cap L$은 $K$와 $L$에 포함되므로 2에 의해 $a \in K$이고 $a \in L$이다. 그러면 $a \in K \cap L = Q$가 되어 $a \notin Q$와 모순이다.
:::

:::exercise[법 n의 정수에서 mM = M]
$n \ge 2$와 $m$이 정수이고, $M = \mathbb{Z}_n$을 $\mathbb{Z}$-가군으로 보며 $I = m\mathbb{Z}$라 하자.

1. $IM = M$인 것은 정확히 $\gcd(m, n) = 1$일 때임을 보여라.
2. $m = 12$, $n = 35$일 때 $(1 - a)M = \{[0]\}$인 $a \in I$를 모두 구하여라.
3. $R$이 단위원을 갖는 가환환, $I$가 $R$의 아이디얼, $M$이 (유한생성이 아니어도 되는) $R$-가군이라 하자. $(1 - a)M = \{0_M\}$인 $a \in I$가 있으면 $IM = M$임을 보여라. 이것은 나카야마 보조정리의 (1)과 어떤 관계인가?
:::

:::solution
**1.** $M$은 $[1]$로 생성되므로 [[monic-relation-of-an-endomorphism|자기준동형의 모닉 관계식]]의 (1)의 (ii)에 의해 $IM = \{c[1] : c \in m\mathbb{Z}\} = \{[mk] : k \in \mathbb{Z}\}$이다. $IM$은 부분가군이고(같은 항목의 (1)의 (i)) $M$은 $[1]$로 생성되므로, $IM = M$인 것은 정확히 $[1] \in IM$일 때, 곧 $mk + nl = 1$인 정수 $k$, $l$이 있을 때이다. 그런 $k$, $l$이 있으면 $m$과 $n$의 공약수는 $1$을 나누므로 $\gcd(m, n) = 1$이다. 거꾸로 $\gcd(m, n) = 1$이면 $n \ne 0$이므로 [[bezout-identity|베주 항등식]]에 의해 그런 $k$, $l$이 있다.

**2.** $(1 - a)M = \{[0]\}$인 것은 정확히 생성원 $[1]$에서 $[1 - a] = [0]$일 때, 곧 $35 \mid 1 - a$일 때이다. $a = 12k$로 쓰자. $12 \cdot 3 = 36$이고 $35 \mid 36 - 1$이므로 $k = 3$은 조건을 만족한다. $35 \mid 1 - 12k$이면 $35 \mid 3 - 36k$이고, $35 \mid 35k$를 더하면 $35 \mid 3 - k$이다. 거꾸로 $k = 3 + 35t$이면 $1 - 12k = -35 - 35 \cdot 12t$는 $35$의 배수이다. 따라서 답은
$$
a = 36 + 420t \quad (t \in \mathbb{Z})
$$
이다. 예를 들어 $t = -1$이면 $a = -384 = 12 \cdot (-32)$이고 $1 - a = 385 = 35 \cdot 11$이다.

**3.** $x \in M$이면 $(1 - a)x = 0_M$이므로 $x = ax$이고, $a \in I$이므로 자기준동형의 모닉 관계식의 (1)의 (i)에 의해 $ax \in IM$이다. 따라서 $M \subseteq IM$이고 $IM = M$이다.

이것은 [[nakayama-lemma|나카야마 보조정리]]의 (1)의 역이다. 유한생성이라는 가정은 $IM = M$에서 $a$를 찾는 쪽에서만 쓰인다.
:::

:::exercise[몫가군이 자기 자신과 동형일 때]
$R$이 단위원을 갖는 가환환이고 $M$이 $R$-가군이라 하자.

1. $M$이 유한생성이고 $N \subseteq N'$이 $M$의 부분가군이며 $M/N \cong M/N'$이면 $N = N'$임을 보여라.
2. $M$이 유한생성이고 $N$이 $M$의 부분가군이며 $M/N \cong M$이면 $N = \{0_M\}$임을 보여라.
3. $\mathbb{Z}$-가군 $M = \mathbb{Z}[X]$에서, 짝수 번호의 계수가 모두 $0$인 다항식 전체를 $N$이라 하자. $M/N \cong M$이지만 $N \ne \{0\}$임을 보여라.
:::

:::solution
**1.** $N \subseteq N'$이므로 [[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]]의 (4)의 (i)을 항등함수 $M \to M$에 쓰면, $x + N$을 $x + N'$으로 보내는 전사 준동형 $\theta : M/N \to M/N'$이 있고 $\operatorname{Ker} \theta = \pi_N(N')$이다. $\sigma : M/N' \to M/N$이 동형사상이라 하자. $\sigma \circ \theta : M/N \to M/N$은 전사인 준동형이고, $M/N$은 유한생성이다([[quotient-module|몫가군]]의 (4)의 (i)). [[surjective-endomorphism-of-a-finitely-generated-module|유한생성 가군의 전사 자기준동형]]의 (1)에 의해 $\sigma \circ \theta$는 단사이고, 따라서 $\theta$도 단사이다. 그러므로 $\pi_N(N') = \{N\}$, 곧 모든 $x \in N'$에서 $x + N = N$이다. 몫가군의 (2)에 의해 $N' \subseteq N$이므로 $N = N'$이다.

**2.** 몫가군의 (5)에 의해 $M/\{0_M\} \cong M \cong M/N$이고 $\{0_M\} \subseteq N$이다. 1에서 $N = \{0_M\}$이다.

**3.** $f \in M$에 대하여 $\varphi(f)$를, $0$ 이상인 모든 $n$에서 $\operatorname{coef}_n(\varphi(f)) = \operatorname{coef}_{2n}(f)$인 다항식으로 정하자. $f$의 계수가 $0$이 아닌 번호는 유한 개이므로 $\varphi(f)$는 다항식이고, $\varphi : M \to M$은 $\mathbb{Z}$-준동형이다. $g = \sum_{k=0}^{K} b_k X^k$이면 $\varphi\bigl(\sum_{k=0}^{K} b_k X^{2k}\bigr) = g$이므로 $\varphi$는 전사이다. $\operatorname{Ker} \varphi = N$이므로 가군의 제1 동형 정리의 (3)에 의해 $M/N \cong M$이다. 그러나 $X \in N$이다. 2와 어긋나지 않는 것은 $M$이 유한생성이 아니기 때문이다. 유한 개의 다항식의 정수 계수 일차결합은 차수가 그 다항식들의 차수의 최댓값을 넘지 못한다.
:::

:::exercise[전사인 환 자기준동형]
$R$이 단위원을 갖는 가환환이고 $\varphi : R \to R$이 전사인 환 준동형이라 하자.

1. $R$이 극대 조건을 가지면 $\varphi$는 환 동형사상임을 보여라.
2. $U$를 자연수 전체에서 $\mathbb{Z}_2$로 가는 함수 전체의 집합에 값마다 더하고 곱하는 연산을 준 환이라 하자. 이 환은 값마다 계산 법칙이 성립하므로 단위원을 갖는 가환환이다. 전사이지만 단사가 아닌 환 준동형 $U \to U$를 하나 들고, $U$가 극대 조건을 갖지 않음을 보여라.
3. 1에 [[surjective-endomorphism-of-a-finitely-generated-module|유한생성 가군의 전사 자기준동형]]의 (1)을 $M = R$로 두어 바로 쓸 수 없는 까닭은 무엇인가?
:::

:::solution
**1.** $\varphi^0$을 항등함수, $\varphi^{n+1} = \varphi \circ \varphi^n$으로 두면 모든 $\varphi^n$은 전사인 환 준동형이다([[ring-homomorphism|환 준동형]]의 (6)). $K_n = \operatorname{Ker} \varphi^n$은 $R$의 아이디얼이고([[ideal|아이디얼]]의 (5)), $\varphi^n(a) = 0$이면 $\varphi^{n+1}(a) = \varphi(0) = 0$이므로 $K_n \subseteq K_{n+1}$이다. [[maximal-condition-on-submodules|극대 조건을 갖는 가군과 환]]의 (2)에 의해 $K_k = K_{k+1}$인 $k \ge 0$이 있다.

$\varphi(a) = 0$이라 하자. $\varphi^k$가 전사이므로 $a = \varphi^k(b)$인 $b \in R$이 있고, $\varphi^{k+1}(b) = \varphi(a) = 0$이다. 따라서 $b \in K_{k+1} = K_k$이고 $a = \varphi^k(b) = 0$이다. 환 준동형의 (2)에 의해 $\varphi$는 단사이고, 전사이므로 환 동형사상이다.

**2.** $u \in U$에 대하여 $\varphi(u)$를 $\varphi(u)(n) = u(n + 1)$인 함수로 정하자. 덧셈과 곱셈이 값마다의 것이므로 $\varphi$는 환 준동형이다. $v \in U$가 주어지면 $u(1) = [0]$, $u(n + 1) = v(n)$인 $u$에서 $\varphi(u) = v$이므로 $\varphi$는 전사이다. $1$에서의 값만 $[1]$이고 나머지 값이 $[0]$인 함수 $e$는 $0$이 아니지만 $\varphi(e) = 0$이므로 $\varphi$는 단사가 아니다. $U$가 극대 조건을 가졌다면 1에 의해 $\varphi$는 단사였을 것이다. 따라서 $U$는 극대 조건을 갖지 않는다.

**3.** 그 정리는 $R$-준동형에 대한 것인데, 환 준동형 $\varphi$는 $R$-준동형이 아닐 수 있다. 환 준동형은 $\varphi(ra) = \varphi(r)\varphi(a)$를 만족하고, $R$-준동형은 $\varphi(ra) = r\varphi(a)$를 만족해야 한다. $\varphi$가 전사이면 $\varphi(1) = 1$이므로(환 준동형의 (5)), 두 조건을 함께 만족하는 것은 $\varphi(r) = r$인 항등함수뿐이다. 실제로 $R$-가군 $R$은 언제나 유한생성이지만 2의 $\varphi$는 단사가 아니다.
:::

:::exercise[두 몫가군과 교집합의 몫]
$R$이 단위원을 갖는 가환환이고 $M$이 $R$-가군이라 하자.

1. $N_1$, $N_2$가 $M$의 부분가군이고 $M/N_1$과 $M/N_2$가 극대 조건을 가지면 $M/(N_1 \cap N_2)$도 극대 조건을 가짐을 보여라.
2. $I_1$, $I_2$가 $R$의 진아이디얼이고 환 $R/I_1$과 $R/I_2$가 극대 조건을 가지며 $I_1 \cap I_2 = \{0\}$이면 $R$도 극대 조건을 가짐을 보여라.
3. $\mathbb{Z}$-가군 $M = \mathbb{Z}[X]$와 자연수 $n$에 대한 부분가군 $N_n = X^n\mathbb{Z}[X]$를 생각하자. 모든 $M/N_n$이 극대 조건을 갖지만 $M/\bigcap_{n \ge 1} N_n$은 갖지 않음을 보여라. 여기서 $\bigcap_{n \ge 1} N_n$은 모든 자연수 $n$에서 $N_n$에 드는 원소 전체이다.
:::

:::solution
**1.** 각 $x$를 $(x + N_1, x + N_2)$로 보내는 함수 $\rho : M \to M/N_1 \oplus M/N_2$는 $R$-준동형이다([[direct-sum-of-modules|가군의 유한 직합]]의 (5)의 (ii)). $\rho(x) = 0$인 것은 정확히 $x \in N_1$이고 $x \in N_2$일 때이므로 $\operatorname{Ker} \rho = N_1 \cap N_2$이고, [[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]]의 (2)에 의해 $M/(N_1 \cap N_2) \cong \operatorname{Ran} \rho$이다. [[permanence-of-the-maximal-condition|극대 조건의 유전]]의 (3)의 (i)에 의해 직합은 극대 조건을 갖고, (1)에 의해 그 부분가군 $\operatorname{Ran} \rho$도 갖는다. [[maximal-condition-on-submodules|극대 조건을 갖는 가군과 환]]의 (7)의 (i)에 의해 $M/(N_1 \cap N_2)$도 극대 조건을 갖는다.

**2.** 환 $R/I_1$이 극대 조건을 갖는다는 것은 $R/I_1$-가군 $R/I_1$이 갖는다는 것이다. 표준 준동형 $R \to R/I_1$은 전사이므로, 극대 조건의 유전의 (6)의 둘째 문장에 의해 $R$-가군 $R/I_1$도 극대 조건을 갖는다. $R/I_2$도 같다. 1을 $M = R$, $N_1 = I_1$, $N_2 = I_2$에 쓰면 $R$-가군 $R/\{0\}$이 극대 조건을 갖고, $R/\{0\} \cong R$이므로([[quotient-module|몫가군]]의 (5)) $R$이 극대 조건을 갖는다.

**3.** $X^n\mathbb{Z}[X]$는 $n$보다 작은 번호의 계수가 모두 $0$인 다항식 전체이다. 따라서 $M/N_n$은 $1, X, \dots, X^{n-1}$의 잉여류로 생성되는 유한생성 $\mathbb{Z}$-가군이다. 환 $\mathbb{Z}$는 극대 조건을 가지므로(극대 조건을 갖는 가군과 환의 (3)의 (ii)) 극대 조건의 유전의 (3)의 (ii)에 의해 $M/N_n$은 극대 조건을 갖는다.

모든 $N_n$에 드는 다항식은 모든 계수가 $0$이므로 $\bigcap_{n \ge 1} N_n = \{0\}$이고, 몫은 $M$과 동형이다. $M$은 유한생성이 아니다. 유한 개의 다항식의 정수 계수 일차결합은 차수가 그 다항식들의 차수의 최댓값을 넘지 못하기 때문이다. 극대 조건을 갖는 가군과 환의 (1)에 의해 $M$은 극대 조건을 갖지 않고, 그와 동형인 $M/\{0\}$도 갖지 않는다. 1을 되풀이해 쓰면 유한 개의 교집합까지는 가지만, 끝없이 많은 부분가군의 교집합에는 1과 같은 말이 통하지 않는다.
:::

:::exercise[제곱해도 그대로인 유한생성 아이디얼]
$R$이 단위원을 갖는 가환환이고 $I$가 $I^2 = I$인 $R$의 아이디얼이라 하자.

1. $I$가 유한생성이면 $I = eR$이고 $e^2 = e$인 $e \in I$가 정확히 하나 있음을 보여라.
2. $R$이 정역이고 $I$가 유한생성이면 $I = \{0\}$이거나 $I = R$임을 보여라.
3. $R = \mathbb{Z}_{60}$이고 $I = [12]\mathbb{Z}_{60}$일 때 $I^2 = I$임을 확인하고 1의 $e$를 구하여라.
4. 문제 '전사인 환 자기준동형'의 환 $U$에서, 값이 $[0]$이 아닌 자연수가 유한 개인 함수 전체를 $I$라 하자. $I^2 = I$이지만 $I$는 원소 하나로 생성되지 않음을 보여라.
:::

:::solution
**1.** $R$-가군 $M = I$를 보자. [[monic-relation-of-an-endomorphism|자기준동형의 모닉 관계식]]의 (1)의 (iv)에 의해 가군으로서의 $IM$은 아이디얼의 곱 $II = I^2$과 같으므로 $IM = M$이다. $M$은 유한생성이므로 [[nakayama-lemma|나카야마 보조정리]]의 (1)에 의해 $(1 - e)I = \{0\}$인 $e \in I$가 있다. $e \in I$에 이것을 쓰면 $(1 - e)e = 0$, 곧 $e^2 = e$이다. $x \in I$이면 $x = ex \in eR$이므로 $I \subseteq eR$이고, $e \in I$이므로 $I = eR$이다.

$f \in I$도 $I = fR$이고 $f^2 = f$라 하자. $e = fr$인 $r \in R$이 있으므로 $fe = f^2r = fr = e$이고, 마찬가지로 $ef = f$이다. 따라서 $e = f$이다.

**2.** 1의 $e$는 $ee = e$를 만족하므로 [[integral-domain|영인자와 정역]]의 (5)에 의해 $e = 0$이거나 $e = 1$이고, $I = eR$은 $\{0\}$이거나 $R$이다.

**3.** [[product-of-ideals|아이디얼의 곱]]의 (3)에 의해 $I^2 = [144]\mathbb{Z}_{60} = [24]\mathbb{Z}_{60}$이다. $[24] = [2][12]$이고 $[3][24] = [72] = [12]$이므로 두 아이디얼은 같다. 1의 $e$는 $(1 - e)[12] = [0]$인 $I$의 원소이다. $e = [12k]$로 쓰면 조건은 $60 \mid 12(1 - 12k)$, 곧 $5 \mid 1 - 12k$이고, $12k - 2k = 10k$이므로 $5 \mid 1 - 2k$와 같다. $k = 3$이 이것을 만족하므로 $e = [36]$이다. 실제로 $36^2 = 1296 = 21 \cdot 60 + 36$이고 $[36][12] = [432] = [12]$이다.

**4.** $I$는 $0$을 품고, $f, g \in I$이고 $u \in U$이면 $f - g$와 $uf$의 값이 $[0]$이 아닌 자연수는 유한 개이므로 $I$는 아이디얼이다. $f \in I$이면 $f$의 값은 $[0]$이나 $[1]$이므로 $f = ff \in I^2$이다. 따라서 $I^2 = I$이다. $e \in I$이면 $eU$의 모든 원소는 $e(n) = [0]$인 $n$에서 값이 $[0]$이다. $e(n) = [0]$인 $n$을 하나 잡으면($e(n) \ne [0]$인 $n$은 유한 개이므로 있다), $n$에서만 값이 $[1]$인 함수는 $I$에 속하지만 $eU$에 속하지 않는다. 그러므로 $I = eU$인 $e$는 없다. 1에 의해 이 $I$는 유한생성도 아니다.
:::

:::exercise[아이디얼의 원소를 곱하는 자기준동형]
$R$이 단위원을 갖는 가환환이고 $M$이 유한생성 $R$-가군이며 $\varphi : M \to M$이 $R$-준동형이라 하자. $I$는 $R$의 아이디얼이고 $\varphi(M) \subseteq IM$이다. 또 $I$의 원소 $a$마다 $a^t = 0$인 자연수 $t$가 있다고 하자($t$는 $a$에 따라 달라도 된다).

1. $\varphi^N$이 영 준동형인 자연수 $N$이 있음을 보여라.
2. $R = \mathbb{Z}_8$, $M = R^2$이고 $\varphi(x, y) = ([2]y,\ [2]x + [4]y)$일 때, $\varphi^N$이 영 준동형인 가장 작은 자연수 $N$을 구하여라.
:::

:::solution
**1.** [[monic-relation-of-an-endomorphism|자기준동형의 모닉 관계식]]의 (2)에 의해 정수 $D \ge 1$과 $a_e \in I^{D-e}$($0 \le e \le D - 1$)가 있어 모든 $x \in M$에서
$$
\varphi^D(x) = -\sum_{e=0}^{D-1} a_e\,\varphi^e(x)
$$
이다. $D - e \ge 1$이므로 $a_e \in I$이다. $J = a_0R + \cdots + a_{D-1}R$로 두면 $\varphi^D(M) \subseteq JM$이다.

*$J^m = \{0\}$인 자연수 $m$이 있다.* $a_e^t = 0$이 모든 $e$에서 성립하는 자연수 $t$를 하나 잡고(유한 개의 지수의 최댓값) $m = D(t - 1) + 1$로 두자. $J$의 원소 $m$개의 곱을 전개하면 각 항은 $a_0, \dots, a_{D-1}$ 가운데 $m$개(되풀이를 허락한다)의 곱의 배수이다. $D$개의 $a_e$가 저마다 $t - 1$번 이하로 나오면 모두 합해 $D(t - 1) < m$번이므로, 어떤 $a_e$는 $t$번 이상 나오고 그 항은 $0$이다. [[product-of-finitely-many-ideals|아이디얼의 유한 곱과 거듭제곱]]의 (3)에 의해 $J^m = \{0\}$이다.

*$\varphi^{Dk}(M) \subseteq J^kM$이다($k \ge 0$).* $k = 0$이면 $J^0M = RM = M$이다. $k$에서 성립하면, 모닉 관계식 항목의 (1)의 (iii)과 (iv)에 의해
$$
\begin{aligned}
\varphi^{D(k+1)}(M) &\subseteq \varphi^D(J^kM) \\
&= J^k\varphi^D(M) \\
&\subseteq J^k(JM) = J^{k+1}M
\end{aligned}
$$
이다. $k = m$으로 두면 $\varphi^{Dm}(M) \subseteq \{0\}M = \{0_M\}$이므로 $N = Dm$이면 된다.

**2.** 직접 계산하면
$$
\begin{aligned}
&\varphi^2(x, y) \\
&\quad = ([4]x + [8]y,\ [8]x + [20]y) \\
&\quad = ([4]x,\ [4]y), \\
&\varphi^3(x, y) \\
&\quad = ([8]y,\ [8]x + [16]y) \\
&\quad = ([0], [0])
\end{aligned}
$$
이다. $\varphi^2([1], [0]) = ([4], [0]) \ne ([0], [0])$이므로 $\varphi^2$은 영 준동형이 아니고, 따라서 $\varphi$도 아니다. 답은 $N = 3$이다. 여기서 $I = [2]\mathbb{Z}_8$이고 $I$의 모든 원소의 세제곱은 $[0]$이다.
:::

:::exercise[상수와 X의 배수의 합으로 된 환]
$k$가 체이고 $B = k[X_1, X_2]$, $X = X_1$, $Y = X_2$라 하자. $1$ 이상인 모든 정수 $j$에서 $Y^j$의 계수가 $0$인 $f \in B$ 전체를 $R$이라 하자. 곧 $R$은 상수와 $X$의 배수의 합 전체이다. $n \ge 0$마다 $R$의 원소 $X, XY, \dots, XY^n$으로 생성한 $R$의 아이디얼을 $I_n$이라 하자.

1. $R$이 $1$을 원소로 갖는 $B$의 부분환임을 보여라.
2. 모든 $n \ge 0$에서 $XY^{n+1} \notin I_n$임을 보이고, $R$이 극대 조건을 갖지 않음을 보여라.
3. $B$가 극대 조건을 가짐을 보여라. $B$가 $R$-가군으로 유한생성이 아님도 보여라.
:::

:::solution
$X^iY^j$의 계수, 곧 지수 벡터 $(i, j)$에서의 계수를 $\operatorname{coef}_{(i,j)}$로 쓴다.

**1.** $1 \in R$이고 $R$은 뺄셈에 닫혀 있다. $f, g \in R$이고 $j \ge 1$이면
$$
\begin{aligned}
&\operatorname{coef}_{(0,j)}(fg) \\
&\quad = \sum_{a+b=j} \operatorname{coef}_{(0,a)}(f)\operatorname{coef}_{(0,b)}(g)
\end{aligned}
$$
이다. $a + b = j \ge 1$이면 $a \ge 1$이거나 $b \ge 1$이므로 모든 항이 $0$이고 $fg \in R$이다.

**2.** $XY^{n+1} = \sum_{j=0}^{n} XY^j r_j$인 $r_0, \dots, r_n \in R$이 있다고 하자. [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]의 (4)의 (iv)에 의해 오른쪽의 $(1, n + 1)$에서의 계수는 $\sum_{j=0}^{n} \operatorname{coef}_{(0, n+1-j)}(r_j)$이고, $n + 1 - j \ge 1$이므로 이것은 $0$이다. 왼쪽의 계수는 $1$이므로 모순이다. 따라서 $XY^{n+1} \notin I_n$이고, 오름차순 열 $I_0 \subseteq I_1 \subseteq \cdots$에서 모든 $n$에 대하여 $I_n \ne I_{n+1}$이다. [[maximal-condition-on-submodules|극대 조건을 갖는 가군과 환]]의 (2)에 의해 $R$은 극대 조건을 갖지 않는다.

**3.** [[hilbert-basis-theorem-for-the-maximal-condition|극대 조건에 대한 힐베르트 기저 정리]]의 (3)에 의해 체 위의 다항식환 $B$는 극대 조건을 갖는다.

$J = XB$로 두자. $J \subseteq R$이고 $J$는 $R$의 아이디얼이다. $f \in J$는 $i \ge 1$인 항 $cX^iY^j$의 유한 합이고, $cX^iY^j = XY^j \cdot (cX^{i-1})$에서 $cX^{i-1} \in R$이다. 따라서 $f$의 항에 나오는 $j$가 모두 $n$ 이하이면 $f \in I_n$이다. $J$가 $R$의 유한생성 아이디얼이라면 그 생성원들이 모두 한 $I_n$에 들도록 $n$을 크게 잡을 수 있어 $J \subseteq I_n$이다. 그러나 $XY^{n+1} \in J$이고 $XY^{n+1} \notin I_n$이다. 그러므로 $J$는 유한생성이 아니다.

$f$를 $Xf$로 보내는 함수 $B \to J$는 $R$-가군의 동형사상이다($B$가 정역이므로 단사이다). $B$가 $R$-가군으로 유한생성이라면 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 (6)의 (iii)에 의해 $J$도 유한생성이어야 하므로 모순이다.

따라서 극대 조건을 갖는 환의 부분환이 극대 조건을 갖지 않을 수 있다. [[permanence-of-the-maximal-condition|극대 조건의 유전]]의 (5)는 작은 환 $R$에서 유한생성인 큰 환 $B$로 올라가는 말이고, 거꾸로 내려오는 말이 아니다.
:::
