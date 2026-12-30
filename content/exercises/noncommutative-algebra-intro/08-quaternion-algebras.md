---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-29
---

:::exercise[왼쪽 몫과 오른쪽 몫]
$Q = \operatorname{Quat}_{\mathbb{Q}}(-2, 5)$에서 $q = 1 + i + j$라 하자.

1. $\operatorname{trd}(q)$, $\operatorname{nrd}(q)$, $q^{-1}$을 구하여라.
2. $qx = l$인 $x \in Q$와 $yq = l$인 $y \in Q$를 구하여라.
3. $x \ne y$이지만 $\operatorname{nrd}(x) = \operatorname{nrd}(y)$이다. 계산하지 않고 그 까닭을 말하여라.
:::

:::solution
[[quaternion-algebra|체 위의 사원수 대수]]의 곱셈표에서 $a = -2$, $b = 5$이면
$$
\begin{gathered}
i^2 = -2, \quad j^2 = 5, \\
il = -2j, \quad li = 2j, \\
jl = -5i, \quad lj = 5i
\end{gathered}
$$
이다.

**1.** [[conjugation-and-reduced-norm|사원수 대수의 켤레와 노름 형식]]의 정의에 의해 $\operatorname{trd}(q) = 2$이고
$$
\operatorname{nrd}(q) = 1 + 2 - 5 = -2
$$
이다. 그 (2)의 (iii)에 의해
$$
\begin{aligned}
q^{-1} &= -\tfrac{1}{2}(1 - i - j) \\
&= \tfrac{1}{2}(-1 + i + j)
\end{aligned}
$$
이다.

**2.** $x = q^{-1}l$이고 $y = lq^{-1}$이다. 곱셈표에서
$$
\begin{aligned}
x &= \tfrac{1}{2}(-l + il + jl) \\
&= \tfrac{1}{2}(-5i - 2j - l), \\
y &= \tfrac{1}{2}(-l + li + lj) \\
&= \tfrac{1}{2}(5i + 2j - l)
\end{aligned}
$$
이다.

**3.** $\operatorname{nrd}$는 곱을 보존하고 그 값은 체 $\mathbb{Q}$의 원소이므로 순서에 상관없이 $\operatorname{nrd}(x) = \operatorname{nrd}(q)^{-1}\operatorname{nrd}(l) = \operatorname{nrd}(y)$이다. ($\operatorname{nrd}(l) = ab = -10$이므로 이 값은 $5$이다.)
:::

:::exercise[행렬대수임을 알려 주는 원소]
$k$가 표수가 $2$가 아닌 체이고 $Q$가 $k$ 위의 사원수 대수라 하자.

1. 다음 셋이 서로 동치임을 보여라. (가) $Q \cong M_{2 \times 2}(k)$이다. (나) $x^2 = 0$이고 $x \ne 0$인 $x \in Q$가 있다. (다) $x^2 = 1$이고 $x \ne 1$, $x \ne -1$인 $x \in Q$가 있다.
2. $\operatorname{Quat}_{\mathbb{Q}}(2, -1)$에서 (나)의 $x$와 (다)의 $x$를 하나씩 찾아라.
:::

:::solution
**1.** (가)를 가정하자. $M_{2 \times 2}(k)$에서 $E_{1,2}$는 $O$가 아니고 제곱이 $O$이다. $E_{1,1} - E_{2,2}$는 제곱이 $I_2$이고, $k$에서 $1 \ne -1$이므로 $\pm I_2$가 아니다. 동형사상으로 옮기면 (나)와 (다)가 성립한다.

(나)를 가정하자. $xx = 0$이고 $x \ne 0$이므로 $Q$는 나눗셈환이 아니다. (다)를 가정하면 $(x - 1)(x + 1) = x^2 - 1 = 0$이고 두 인수가 $0$이 아니므로 $Q$는 역시 나눗셈환이 아니다. [[splitting-criterion-for-quaternion-algebras|사원수 대수가 행렬대수일 조건]]의 (1)에 의해 나눗셈환이 아닌 사원수 대수는 $M_{2 \times 2}(k)$와 동형이므로 (가)가 성립한다.

**2.** 순사원수 $x = yi + zj + wl$의 제곱은 $-\operatorname{nrd}(x) = ay^2 + bz^2 - abw^2$이다. $a = 2$, $b = -1$이면
$$
x^2 = 2y^2 - z^2 + 2w^2
$$
이다. $(y, z, w) = (1, 2, 1)$이면 $2 - 4 + 2 = 0$이므로 $i + 2j + l$은 (나)의 예이다. $(y, z, w) = (1, 1, 0)$이면 $2 - 1 = 1$이므로 $i + j$는 (다)의 예이다. 따라서 $\operatorname{Quat}_{\mathbb{Q}}(2, -1) \cong M_{2 \times 2}(\mathbb{Q})$이다.
:::

:::exercise[분기하는 곳을 구하여 네 대수를 견주기]
다음 네 집합을 구하여라.
$$
\begin{gathered}
\operatorname{Ram}(-15, -7), \quad \operatorname{Ram}(-6, 35), \\
\operatorname{Ram}(-1, 3), \quad \operatorname{Ram}(-3, 7)
\end{gathered}
$$
대응하는 네 사원수 대수 $\operatorname{Quat}_{\mathbb{Q}}(a, b)$ 가운데 서로 동형인 것은 어느 것이고, $M_{2 \times 2}(\mathbb{Q})$와 동형인 것은 어느 것인가?
:::

:::solution
실수에서는 [[hilbert-symbol|힐베르트 기호]]의 (7)을 쓴다. 홀수인 소수 $p$에서는 [[hilbert-symbol-for-odd-primes|홀수인 소수의 힐베르트 기호]]의 (4)에 의해 $a$나 $b$를 나누는 $p$만 보면 된다. 네 경우 모두 $p$는 두 수 가운데 하나만을 한 번 나누므로, 그 (3)의 (ii)와 (1)의 (iii)에 의해 기호는 나머지 한 수 $v$의 르장드르 기호 $\left(\frac{v}{p}\right)$이다. $p = 2$에서는 [[hilbert-symbol-for-two|소수 2 의 힐베르트 기호]]를 쓴다. 법 $5$의 이차잉여는 $1$, $4$이고 법 $7$의 이차잉여는 $1$, $2$, $4$이다.

**$(-15, -7)$.** 두 수가 음수이므로 $\mathbb{R}$에서 $-1$이다. $-15 \equiv 1 \pmod 4$이므로 $p = 2$에서는 $1$이다. 나머지는
$$
\begin{aligned}
p = 3 &: \left(\tfrac{-7}{3}\right) = \left(\tfrac{2}{3}\right) = -1, \\
p = 5 &: \left(\tfrac{-7}{5}\right) = \left(\tfrac{3}{5}\right) = -1, \\
p = 7 &: \left(\tfrac{-15}{7}\right) = \left(\tfrac{6}{7}\right) = -1
\end{aligned}
$$
이다. 따라서 $\operatorname{Ram}(-15, -7) = \{\mathbb{R}, \mathbb{Q}_3, \mathbb{Q}_5, \mathbb{Q}_7\}$이다.

**$(-6, 35)$.** $35 > 0$이므로 $\mathbb{R}$에서 $1$이다. $-6 = 2 \cdot (-3)$이므로 $p = 2$에서는 $(-3, 35)_2\,\lambda_8(35)$이다. $-3 \equiv 1 \pmod 4$이므로 앞의 것은 $1$이고, $35 \equiv 3 \pmod 8$이므로 뒤의 것은 $-1$이다. 나머지는
$$
\begin{aligned}
p = 3 &: \left(\tfrac{35}{3}\right) = \left(\tfrac{2}{3}\right) = -1, \\
p = 5 &: \left(\tfrac{-6}{5}\right) = \left(\tfrac{4}{5}\right) = 1, \\
p = 7 &: \left(\tfrac{-6}{7}\right) = \left(\tfrac{1}{7}\right) = 1
\end{aligned}
$$
이다. 따라서 $\operatorname{Ram}(-6, 35) = \{\mathbb{Q}_2, \mathbb{Q}_3\}$이다.

**$(-1, 3)$.** $\mathbb{R}$에서 $1$이다. $-1 \equiv 3 \pmod 4$이고 $3 \equiv 3 \pmod 4$이므로 $p = 2$에서 $-1$이고, $p = 3$에서 $\left(\frac{-1}{3}\right) = -1$이다. 따라서 $\operatorname{Ram}(-1, 3) = \{\mathbb{Q}_2, \mathbb{Q}_3\}$이다.

**$(-3, 7)$.** $\mathbb{R}$에서 $1$이다. $-3 \equiv 1 \pmod 4$이므로 $p = 2$에서 $1$이다. $p = 3$에서 $\left(\frac{7}{3}\right) = \left(\frac{1}{3}\right) = 1$이고 $p = 7$에서 $\left(\frac{-3}{7}\right) = \left(\frac{4}{7}\right) = 1$이다. 따라서 $\operatorname{Ram}(-3, 7) = \emptyset$이다.

네 집합의 원소의 개수는 $4$, $2$, $2$, $0$으로 모두 짝수이고, [[quaternion-algebras-over-the-rational-numbers|유리수 위의 사원수 대수]]의 (1)과 맞는다. 그 (2)에 의해 동형인 것은 $\operatorname{Quat}_{\mathbb{Q}}(-6, 35)$와 $\operatorname{Quat}_{\mathbb{Q}}(-1, 3)$이고, $M_{2 \times 2}(\mathbb{Q})$와 동형인 것은 $\operatorname{Quat}_{\mathbb{Q}}(-3, 7)$이다. 뒤의 것은 $7 = 2^2 + 3 \cdot 1^2$이므로 [[splitting-criterion-for-quaternion-algebras|사원수 대수가 행렬대수일 조건]]의 (1)의 (바)로도 바로 보인다.
:::

:::exercise[한 사원수 대수 안에 들어가는 이차 확대]
$Q = \operatorname{Quat}_{\mathbb{Q}}(-1, 3)$이라 하자. $c$가 유리수의 제곱이 아닌 유리수일 때 $K_c = \mathbb{Q}[X]/(X^2 - c)\mathbb{Q}[X]$로 쓴다.

1. $x^2 = 5$인 $x \in Q$와 $x^2 = -3$인 $x \in Q$를 하나씩 찾아라.
2. $x^2 = 7$인 $x \in Q$는 없음을 보여라.
3. $K_5$, $K_{-3}$, $K_7$ 가운데 $Q$를 분해하는 체는 어느 것인가?
:::

:::solution
$x = yi + zj + wl$이 순사원수이면 [[conjugation-and-reduced-norm|사원수 대수의 켤레와 노름 형식]]의 (3)의 (i)에 의해
$$
\begin{aligned}
x^2 &= -\operatorname{nrd}(x) \\
&= -y^2 + 3z^2 + 3w^2
\end{aligned}
$$
이다.

**1.** $(y, z, w) = (1, 1, 1)$이면 $-1 + 3 + 3 = 5$이고 $(3, 1, 1)$이면 $-9 + 3 + 3 = -3$이다. 따라서 $i + j + l$과 $3i + j + l$이 답이다.

**2.** $x^2 = 7$이라 하자. $7$은 [[squares-in-p-adic-numbers|홀수인 p 의 제곱수]]의 (2)의 (ii)에서 $p = 7$로 두면 유리수의 제곱이 아니므로 $x \notin \mathbb{Q}$이고, 사원수 대수의 켤레와 노름 형식의 (3)의 (i)에 의해 $x$는 순사원수이다. 곧 $-y^2 + 3z^2 + 3w^2 = 7$인 유리수 $y$, $z$, $w$가 있다. 분모를 없애면
$$
-y^2 + 3z^2 + 3w^2 = 7t^2
$$
이고 $t \ge 1$인 정수 $y$, $z$, $w$, $t$가 있다. 그 가운데 $t$가 가장 작은 것을 잡자.

$7 \equiv 1 \pmod 3$이므로 $y^2 + t^2 \equiv 0 \pmod 3$이다. 정수의 제곱은 법 $3$으로 $0$이나 $1$이고, $0$인 것은 $3$의 배수일 때뿐이므로 $y$와 $t$는 $3$의 배수이다. 그러면 $3(z^2 + w^2) = y^2 + 7t^2$은 $9$의 배수이므로 $z^2 + w^2 \equiv 0 \pmod 3$이고, $z$와 $w$도 $3$의 배수이다. 네 수를 $3$으로 나누면 같은 식을 만족하고 $t$가 더 작은 자연수인 해가 되어 모순이다. 따라서 $x^2 = 7$인 $x \in Q$는 없다.

**3.** $5$는 $5$로 나누어떨어지고 $25$로는 나누어떨어지지 않으므로 유리수의 제곱이 아니고, $-3$은 음수이므로 유리수의 제곱이 아니다. $7$은 2에서 보았다. 그러므로 $K_5$, $K_{-3}$, $K_7$은 $\mathbb{Q}$의 $2$차 확대인 체이다.

[[hilbert-symbol-for-odd-primes|홀수인 소수의 힐베르트 기호]]의 (3)의 (ii)에 의해 $(-1, 3)_3 = \left(\frac{-1}{3}\right) = -1$이므로 $\operatorname{Ram}(-1, 3) \ne \emptyset$이고, [[quaternion-algebras-over-the-rational-numbers|유리수 위의 사원수 대수]]의 (2)에 의해 $Q$는 나눗셈환이다. $\deg Q = 2$이므로 [[base-change-and-splitting|스칼라 확대와 브라우어 군]]의 (4)의 (iii)에 의해 $K_c$가 $Q$를 분해하는 것은 정확히 $\mathbb{Q}$-대수 준동형 $K_c \to Q$가 있을 때이다. 이런 준동형이 있는 것은 정확히 $x^2 = c$인 $x \in Q$가 있을 때이다. 준동형이 있으면 $X$의 류의 상이 $x$이고, $x$가 있으면 $f$를 $f(x)$로 보내는 준동형이 $X^2 - c$를 $0$으로 보내기 때문이다. 따라서 1과 2에 의해 $K_5$와 $K_{-3}$은 $Q$를 분해하고 $K_7$은 분해하지 않는다.
:::

:::exercise[노름이 갖는 값 전체]
$K$는 $\mathbb{R}$이거나 어떤 소수 $p$에 대한 $\mathbb{Q}_p$이고, $Q$는 $K$ 위의 사원수 대수라 하자. $\mathcal{V} = \{\operatorname{nrd}(q) : q \in Q\}$로 둔다.

1. $Q \cong M_{2 \times 2}(K)$이면 $\mathcal{V} = K$임을 보여라.
2. $K = \mathbb{Q}_p$이고 $Q$가 나눗셈환이어도 $\mathcal{V} = \mathbb{Q}_p$임을 보여라.
3. $K = \mathbb{R}$이고 $Q$가 나눗셈환이면 $\mathcal{V}$는 무엇인가? 2의 증명은 어디에서 깨지는가?
:::

:::solution
**1.** [[conjugation-and-reduced-norm|사원수 대수의 켤레와 노름 형식]]의 (5)의 (i)에 의해 $M_{2 \times 2}(K)$의 노름은 행렬식이고, $c \in K$이면 $\det(cE_{1,1} + E_{2,2}) = c$이다. 노름은 그 (3)의 (ii)에 의해 동형사상으로 보존된다.

**2.** $0 = \operatorname{nrd}(0)$이다. $c \in \mathbb{Q}_p$가 $0$이 아니라 하자. $Q$가 나눗셈환이므로 사원수 대수의 켤레와 노름 형식의 (2)의 (iii)에 의해 $\operatorname{nrd}$는 비등방이고, [[isotropic-quadratic-form|등방인 이차형식과 나타내는 값]]의 (1)의 (iii)에 의해 이차형식 $c \cdot \operatorname{nrd}$도 비등방이다. [[quaternion-algebras-over-local-fields|실수와 p진수 위의 사원수 대수]]의 (4)에 의해 $\mathbb{Q}_p$ 위의 $4$차원 비등방 이차형식은 모두 동치이므로 $c \cdot \operatorname{nrd}$와 $\operatorname{nrd}$는 동치이다. $c \cdot \operatorname{nrd}(1) = c$이므로 $c \cdot \operatorname{nrd}$는 $c$를 나타내고, 등방인 이차형식과 나타내는 값의 (1)의 (ii)에 의해 $\operatorname{nrd}$도 $c$를 나타낸다. 곧 $c \in \mathcal{V}$이다.

**3.** 실수와 p진수 위의 사원수 대수의 (1)에 의해 $Q \cong \mathbf{H}$이고, 사원수 대수의 켤레와 노름 형식의 (5)의 (ii)에 의해 노름은 $|q|^2$이므로 $\mathcal{V}$의 원소는 모두 $0$ 이상이다. $c \ge 0$이면 $\operatorname{nrd}(\sqrt{c}\,\mathbf{1}) = c$이므로 $\mathcal{V}$는 $0$ 이상인 실수 전체이다. 2의 증명은 $4$차원 비등방 이차형식이 모두 동치라는 곳에서 깨진다. $\mathbb{R}$에서는 $\operatorname{nrd}$와 $-\operatorname{nrd}$가 모두 비등방이지만, 앞의 것은 $1$을 나타내고 뒤의 것은 나타내지 않으므로 동치가 아니다.
:::

:::exercise[이차 확대를 함께 품는 두 사원수 대수]
$k$가 표수가 $2$가 아닌 체이고 $Q$, $Q'$이 $k$ 위의 사원수 대수라 하자. $c \in k$는 $k$의 원소의 제곱이 아니고, $x^2 = c$인 $x \in Q$와 $x'^2 = c$인 $x' \in Q'$이 있다고 하자.

1. $Q \otimes_k Q' \cong M_{2 \times 2}(Q'')$인 $k$ 위의 사원수 대수 $Q''$이 있음을 보여라.
2. $k = \mathbb{Q}$, $Q = \operatorname{Quat}_{\mathbb{Q}}(-1, 3)$, $Q' = \operatorname{Quat}_{\mathbb{Q}}(5, 2)$라 하자. $x = i + j + l \in Q$와 $y = 3i + j \in Q$에 대하여 $x^2$, $y^2$, $xy + yx$를 구하고, 이것으로 $Q''$을 $\operatorname{Quat}_{\mathbb{Q}}(5, b)$ 꼴로 나타내라.
3. 2의 $Q''$이 나눗셈환임을 보이고 $\operatorname{Ram}(-1, 3)$, $\operatorname{Ram}(5, 2)$와 견주어라.
:::

:::solution
**1.** $c$가 제곱이 아니므로 $X^2 - c$는 기약이고, $K = k[X]/(X^2 - c)k[X]$는 $k$의 $2$차 확대인 체이다. $X$의 류를 $x$와 $x'$으로 보내는 $k$-대수 준동형 $K \to Q$와 $K \to Q'$이 있고, $K$가 체이므로 둘 다 단사이다. $\deg Q = \deg Q' = 2 = [K : k]$이므로 [[maximal-subfields|나눗셈대수의 극대 부분체]]의 (2)에 의해 $K$는 $Q$와 $Q'$을 모두 분해하고, [[splitting-by-a-finite-extension|유한 확대에서의 분해와 차수]]의 (3)의 (ii)에 의해 $Q \otimes_k Q'$도 분해한다.

$Q \otimes_k Q'$은 차수가 $4$인 중심 단순 대수이다. 중심 나눗셈대수 $D$와 자연수 $r$에 대하여 $Q \otimes_k Q' \cong M_{r \times r}(D)$라 하면, $K$는 유한 확대에서의 분해와 차수의 (4)에 의해 $D$를 분해하고 [[base-change-and-splitting|스칼라 확대와 브라우어 군]]의 (4)의 (i)에 의해 $\deg D$는 $2$를 나눈다. $r \cdot \deg D = 4$이다.

$\deg D = 2$이면 $r = 2$이고, [[central-simple-algebras-of-dimension-four|4차원 중심 단순 대수]]의 (1)에 의해 $D$는 사원수 대수이므로 $Q'' = D$로 둔다. $\deg D = 1$이면 $D = k$, $r = 4$이고 $M_{4 \times 4}(k) \cong M_{2 \times 2}(M_{2 \times 2}(k))$이므로 $Q'' = M_{2 \times 2}(k)$로 둔다. 이것도 [[quaternion-algebra|체 위의 사원수 대수]]의 (4)의 (iii)에 의해 사원수 대수이다.

**2.** $Q$에서 $i^2 = -1$, $j^2 = 3$, $l^2 = 3$이고 $i$, $j$, $l$은 둘씩 곱의 순서를 바꾸면 부호가 바뀐다. 따라서
$$
\begin{aligned}
x^2 &= -1 + 3 + 3 = 5, \\
y^2 &= 9 \cdot (-1) + 3 = -6, \\
xy + yx &= 2\bigl(3i^2 + j^2\bigr) \\
&= 2(-3 + 3) = 0
\end{aligned}
$$
이다. 체 위의 사원수 대수의 (2)의 (ii)에 의해 $Q \cong \operatorname{Quat}_{\mathbb{Q}}(5, -6)$이다. [[tensor-product-of-quaternion-algebras|사원수 대수의 텐서곱]]의 (1)의 (i)에 의해
$$
\begin{aligned}
Q \otimes_{\mathbb{Q}} Q' &\cong \operatorname{Quat}_{\mathbb{Q}}(5, -6) \\
&\quad \otimes_{\mathbb{Q}} \operatorname{Quat}_{\mathbb{Q}}(5, 2) \\
&\cong M_{2 \times 2}\bigl(\operatorname{Quat}_{\mathbb{Q}}(5, -12)\bigr)
\end{aligned}
$$
이고, $-12 = -3 \cdot 2^2$이므로 $Q'' = \operatorname{Quat}_{\mathbb{Q}}(5, -3)$으로 둘 수 있다.

**3.** $\operatorname{Ram}(5, -3)$을 구한다. $5 > 0$이므로 $\mathbb{R}$은 들어가지 않고, $5 \equiv 1 \pmod 4$이므로 [[hilbert-symbol-for-two|소수 2 의 힐베르트 기호]]의 (2)에 의해 $\mathbb{Q}_2$도 들어가지 않는다. [[hilbert-symbol-for-odd-primes|홀수인 소수의 힐베르트 기호]]의 (3)의 (ii)와 (4)에 의해 $p = 3$에서 $\left(\frac{5}{3}\right) = \left(\frac{2}{3}\right) = -1$, $p = 5$에서 $\left(\frac{-3}{5}\right) = \left(\frac{2}{5}\right) = -1$이고 나머지 소수에서는 $1$이다. 따라서 $\operatorname{Ram}(5, -3) = \{\mathbb{Q}_3, \mathbb{Q}_5\} \ne \emptyset$이고 $Q''$은 나눗셈환이다.

$(-1, 3)$은 $\mathbb{R}$에서 $1$이고, $-1$과 $3$이 모두 법 $4$로 $3$이므로 $p = 2$에서 $-1$, $p = 3$에서 $\left(\frac{-1}{3}\right) = -1$이다. 곧 $\operatorname{Ram}(-1, 3) = \{\mathbb{Q}_2, \mathbb{Q}_3\}$이다. $(5, 2)$는 $\mathbb{R}$에서 $1$이고, $p = 2$에서 $\lambda_8(5) = -1$, $p = 5$에서 $\left(\frac{2}{5}\right) = -1$이므로 $\operatorname{Ram}(5, 2) = \{\mathbb{Q}_2, \mathbb{Q}_5\}$이다. $Q''$이 분기하는 곳은 $Q$와 $Q'$ 가운데 정확히 하나만 분기하는 곳이다. 둘이 함께 분기하는 $\mathbb{Q}_2$에서는 두 나눗셈대수가 동형이므로 텐서곱이 $M_{4 \times 4}(\mathbb{Q}_2)$가 되어 분기가 사라진다.
:::

:::exercise[노름이 1 인 원소를 교환자로 쓰기]
$k$가 표수가 $2$가 아닌 체이고 $Q = \operatorname{Quat}_k(a, b)$가 나눗셈환이라 하자. $\operatorname{nrd}(q) = 1$인 $q \in Q$를 생각한다.

1. $q \ne -1$이고 $r = 1 + q$이면 $q = r\,\overline{r}^{\,-1}$임을 보여라.
2. $q = rur^{-1}u^{-1}$인 $r, u \in Q^{\times}$가 있음을 보여라. $q = -1$인 경우도 다룬다.
3. 거꾸로 $rur^{-1}u^{-1}$ 꼴의 원소는 모두 노름이 $1$임을 보여라.
4. $\mathbf{H}$에서 $\mathbf{i} = rur^{-1}u^{-1}$인 $r$, $u$를 하나 찾아라.
:::

:::solution
**1.** $q \ne -1$이므로 $r \ne 0$이고, $Q$가 나눗셈환이므로 $r$과 $\overline{r}$은 가역원이다. $\operatorname{nrd}(q) = 1$이므로 [[conjugation-and-reduced-norm|사원수 대수의 켤레와 노름 형식]]의 (1)의 (ii)에 의해 $q\overline{q} = 1$이고
$$
q\,\overline{r} = q(1 + \overline{q}) = q + 1 = r
$$
이다. 오른쪽에 $\overline{r}^{\,-1}$을 곱하면 $q = r\,\overline{r}^{\,-1}$이다.

**2.** 먼저 $q \ne -1$이라 하고 $r = 1 + q$로 둔다.

$r \in k$이면 $q \in k$이고 $q^2 = \operatorname{nrd}(q) = 1$이며 $q \ne -1$이므로 $q = 1$이다. 이때 $u = 1$로 두면 $rur^{-1}u^{-1} = 1 = q$이다.

$r \notin k$라 하자. $r$과 $\overline{r}$은 모두 다항식
$$
X^2 - \operatorname{trd}(r)X + \operatorname{nrd}(r)
$$
에 대입하면 $0$이 된다. $\overline{r}$의 대각합과 노름이 $r$의 것과 같기 때문이다. $r \notin k$이고 $\overline{r} \notin k$이므로 두 원소의 최소다항식은 차수가 $2$이고, 따라서 둘 다 이 다항식이다. [[skolem-noether-theorem|스콜렘–뇌터 정리]]의 (4)의 (ii)에 의해 $\overline{r} = uru^{-1}$인 $u \in Q^{\times}$가 있다. 그러면 $\overline{r}^{\,-1} = ur^{-1}u^{-1}$이고 1에 의해
$$
q = r\,\overline{r}^{\,-1} = rur^{-1}u^{-1}
$$
이다.

$q = -1$이면 $r = i$, $u = j$로 둔다. $ij = -ji$이므로 $iji^{-1}j^{-1} = -ji\,i^{-1}j^{-1} = -1$이다.

**3.** 노름은 곱을 보존하고 그 값은 체 $k$의 원소이므로
$$
\begin{aligned}
&\operatorname{nrd}(rur^{-1}u^{-1}) \\
&\quad = \operatorname{nrd}(r)\operatorname{nrd}(u) \\
&\qquad \cdot \operatorname{nrd}(r)^{-1}\operatorname{nrd}(u)^{-1} = 1
\end{aligned}
$$
이다.

**4.** 1에서처럼 $r = 1 + \mathbf{i}$로 둔다. $\mathbf{j}\mathbf{i}\mathbf{j}^{-1} = -\mathbf{i}$이므로 $\mathbf{j}r\mathbf{j}^{-1} = 1 - \mathbf{i} = \overline{r}$이고 $u = \mathbf{j}$로 둘 수 있다. 확인하면
$$
\begin{aligned}
r\,\overline{r}^{\,-1} &= (1 + \mathbf{i}) \cdot \tfrac{1}{2}(1 + \mathbf{i}) \\
&= \tfrac{1}{2}(1 + 2\mathbf{i} - 1) = \mathbf{i}
\end{aligned}
$$
이다.
:::
