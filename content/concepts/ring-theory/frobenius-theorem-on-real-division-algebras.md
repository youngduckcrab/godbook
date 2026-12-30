---
title: 실수 위의 나눗셈대수에 관한 프로베니우스 정리
title_en: Frobenius' Theorem on Real Division Algebras
aliases: [프로베니우스 정리, 유한차원 실 나눗셈대수의 분류, 실수체 위의 대수적인 나눗셈대수, Frobenius theorem on division algebras, real division algebras]
kind: theorem
field: ring-theory
msc: ["16K20", "11R52", "12E15"]
level: undergrad
summary: 실수체 위의 유한차원 나눗셈대수는 실수체, 복소수체, 사원수의 환 가운데 정확히 하나와 동형임을 증명한다. 제곱이 양이 아닌 실수인 원소들이 부분공간을 이루고 거기에 내적이 생긴다는 것을 쓴다.
requires: [division-ring, center-and-opposite-ring, minimal-polynomial-in-a-finite-dimensional-algebra, inner-product-space, quaternion, factorization-of-real-polynomials]
proof: full
sources:
  - ref: bresar-shulman-frobenius-theorem
    loc: "2절, 첫머리의 글, p.2, Theorem 2.1, p.3; 3절, Theorem 3.4 의 증명, p.5"
    checked: original
    note: "출처는 제곱이 −1 인 원소 a 와 1, a 의 일차결합이 아닌 b 에 대하여, x 를 ax + xa 로 보내는 사상이 1, a, b 가 생성하는 3차원 공간에서 실수인 고윳값을 갖는다는 것으로 a 와 반교환하는 원소를 찾는다. 이 항목은 제곱이 0 이하의 실수인 원소들의 부분공간에 내적을 주고 직교하는 원소를 차례로 찾는다. 유한차원이라는 가정을 모든 원소가 대수적(algebraic)이라는 가정으로 바꾸어도 된다는 것은 출처의 증명 바로 뒤에 적혀 있다. 첫째 확인 질문의 논법은 p.2 에서 홀수 차원의 나눗셈대수가 1차원뿐임을 보이는 것과 같다. 예시의 M₄(ℝ) 안의 나눗셈환은 Theorem 3.4 의 증명에서 ℍ 가 정칙 표현으로 M₄(ℝ) 에 들어간다고 한 것과 같은 대상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathbb{R}$ 위의 [[division-ring|나눗셈대수]]는 환으로서 나눗셈환인 $\mathbb{R}$-대수이다. $D$가 $\mathbb{R}$ 위의 나눗셈대수라 하고, [[center-and-opposite-ring|환의 중심과 중심화, 반대환]]의 (6)의 약속대로 $\mathbb{R} \subseteq Z(D)$로 본다. $f \in \mathbb{R}[X]$에 $a \in D$를 대입한 $f(a)$는 [[minimal-polynomial-in-a-finite-dimensional-algebra|유한차원 대수의 원소와 최소다항식]]의 것이다. $D$에 대하여 다음 조건을 생각한다.

- (대수적) 모든 $a \in D$마다 $f(a) = 0$이고 영다항식이 아닌 $f \in \mathbb{R}[X]$가 있다.

$D$가 $\mathbb{R}$ 위에서 유한차원이면 이 조건이 성립한다. $D$가 이 조건을 만족한다고 하자. 다음이 성립한다.

1. (제곱이 $0$ 이하인 원소)
   $$
   V = \{v \in D : v^2 \in \mathbb{R},\ v^2 \le 0\}
   $$
   이라 하자.
   - (i) $V$는 $D$의 부분공간이고, 모든 $a \in D$는 $a = \alpha + v$($\alpha \in \mathbb{R}$, $v \in V$)로 정확히 한 가지로 쓰인다.
   - (ii) $u, v \in V$이면 $uv + vu \in \mathbb{R}$이고, $\langle u, v \rangle = -\tfrac{1}{2}(uv + vu)$는 $V$ 위의 [[inner-product-space|내적]]이다. $v \in V$이면 $v^2 = -\langle v, v \rangle$이다.
2. (프로베니우스 정리) $D$는 $\mathbb{R}$-대수로서 $\mathbb{R}$, $\mathbb{C}$, [[quaternion|사원수]]의 환 $\mathbf{H}$ 가운데 정확히 하나와 동형이다. 따라서 $D$는 유한차원이고 $\dim_{\mathbb{R}} D$는 $1$, $2$, $4$ 가운데 하나이다.
3. (가환인 경우와 아닌 경우) $D$가 체이면 $D \cong \mathbb{R}$이거나 $D \cong \mathbb{C}$이다. $D$의 곱셈이 가환이 아니면 $D \cong \mathbf{H}$이다.
:::

:::english
A division algebra over $\mathbb{R}$ is an $\mathbb{R}$-algebra which is a division ring as a ring. Let $D$ be a division algebra over $\mathbb{R}$, and regard $\mathbb{R} \subseteq Z(D)$ by the convention in (6) of the entry on the center and the opposite ring. The value $f(a)$ of $f \in \mathbb{R}[X]$ at $a \in D$ is that of the entry on elements of finite-dimensional algebras and minimal polynomials. Consider the following condition on $D$.

- (Algebraic) For every $a \in D$ there is an $f \in \mathbb{R}[X]$, not the zero polynomial, with $f(a) = 0$.

If $D$ is finite-dimensional over $\mathbb{R}$, this condition holds. Suppose that $D$ satisfies it. The following hold.

1. (Elements whose square is at most $0$) Let
   $$
   V = \{v \in D : v^2 \in \mathbb{R},\ v^2 \le 0\}.
   $$
   - (i) $V$ is a subspace of $D$, and every $a \in D$ can be written as $a = \alpha + v$ with $\alpha \in \mathbb{R}$, $v \in V$ in exactly one way.
   - (ii) If $u, v \in V$, then $uv + vu \in \mathbb{R}$, and $\langle u, v \rangle = -\tfrac{1}{2}(uv + vu)$ is an inner product on $V$. If $v \in V$, then $v^2 = -\langle v, v \rangle$.
2. (Frobenius' theorem) As an $\mathbb{R}$-algebra $D$ is isomorphic to exactly one of $\mathbb{R}$, $\mathbb{C}$, and the ring $\mathbf{H}$ of quaternions. Hence $D$ is finite-dimensional and $\dim_{\mathbb{R}} D$ is one of $1$, $2$, $4$.
3. (The commutative and the noncommutative case) If $D$ is a field, then $D \cong \mathbb{R}$ or $D \cong \mathbb{C}$. If the multiplication of $D$ is not commutative, then $D \cong \mathbf{H}$.
:::

## 직관

실수에 $i$를 붙여 복소수를 만들고, 복소수에 $\mathbf{j}$를 붙여 사원수를 만들었습니다. 더 붙이면 무엇이 나올까요? 결합법칙과 나눗셈을 모두 지키면서 유한차원에 머무르는 한 더 나아갈 수 없다는 것이 이 정리입니다.

사원수를 떠올리면 증명의 길이 보입니다. 사원수는 스칼라부 하나와 $3$차원 벡터부로 나뉘고, 벡터부는 제곱하면 $0$ 이하의 실수가 되는 원소들입니다. 두 벡터의 내적은 곱의 순서를 바꾸어 더한 것에서 나옵니다. 아무 나눗셈대수 $D$에서도 같은 말이 됩니다. 제곱해서 $0$ 이하의 실수가 되는 원소들을 모으면 부분공간 $V$가 되고, 내적이 생기고, 직교한다는 것은 $uv = -vu$라는 뜻이 됩니다.

그다음은 직교하는 단위벡터를 하나씩 찾는 일입니다. 하나를 찾으면 복소수, 둘을 찾으면 그 곱이 저절로 셋째가 되어 사원수입니다. 넷째 $l$이 있다면 $l$은 $i$와도 $j$와도 반교환하므로 $ij$와는 교환됩니다. 그런데 $l$은 $k = ij$와도 직교하므로 반교환해야 합니다. 두 말이 부딪치므로 넷째는 없습니다.

## 증명

:::idea
실계수 기약 다항식의 차수가 $2$ 이하라는 것에서, 실수가 아닌 $a$는 $(a - \alpha)^2 = -\beta^2$를 만족한다. 이것으로 $D = \mathbb{R} + V$를 얻고, $V$가 덧셈에 닫혀 있는지를 $(u + v)^2$과 $(u - v)^2$을 더해 확인한다.
:::

:::hint
$u, v \in V$가 서로의 실수배가 아니면 $1$, $u$, $v$는 일차독립이다. $(u \pm v)^2$은 $u \pm v$와 $1$의 일차결합이고, 둘을 더하면 $2u^2 + 2v^2 \in \mathbb{R}$이다.
:::

:::hint
$V$에서 직교하고 제곱이 $-1$인 $i$, $j$를 잡으면 $ij = -ji$이고 $k = ij$도 $V$에 속한다. 이 셋과 직교하는 $l$에 대하여 $kl$을 두 가지로 계산한다.
:::

:::proof
$D$가 유한차원이면 $a \in D$의 최소다항식이 조건의 $f$이다. 나눗셈환의 (3)의 (i)에 의해 $D$에서 곱해서 $0$이 되는 두 원소 가운데 하나는 $0$이다. 이것을 거듭 쓴다.

**실수가 아닌 원소.** $a \in D$이고 $a \notin \mathbb{R}$이라 하자. $f(a) = 0$이고 영다항식이 아닌 $f \in \mathbb{R}[X]$를 잡는다. $0$이 아닌 상수 다항식에 대입한 값은 $0$이 아니므로 $\deg f \ge 1$이다. [[factorization-of-real-polynomials|실계수 다항식의 인수분해]]의 (3)에 의해 $f$는 $0$이 아닌 실수와, $X - r$ 꼴이거나 $\beta > 0$인 $(X - \alpha)^2 + \beta^2$ 꼴인 다항식 몇 개의 곱이다. 대입은 곱을 보존하므로 이 인수 가운데 하나에 $a$를 대입한 값이 $0$이다. $a - r = 0$이면 $a \in \mathbb{R}$이 되므로, 실수 $\alpha$와 $\beta > 0$이 있어
$$
(a - \alpha)^2 = -\beta^2
$$
이다. 곧 $a - \alpha \in V$이다. 이 식을 펼치면 $a^2 = 2\alpha a - (\alpha^2 + \beta^2)$이다.

**1의 증명.** (i) $a \in \mathbb{R}$이면 $a = a + 0$이고, $a \notin \mathbb{R}$이면 $a = \alpha + (a - \alpha)$이므로 모든 원소가 적은 꼴로 쓰인다. $r \in \mathbb{R} \cap V$이면 $r^2 \le 0$이므로 $r = 0$이다. 곧 $\mathbb{R} \cap V = \{0\}$이다. $v \in V$이고 $c \in \mathbb{R}$이면 $(cv)^2 = c^2v^2 \le 0$이므로 $cv \in V$이다.

$u, v \in V$이면 $u + v \in V$임을 보이자. 하나가 다른 하나의 실수배이면 앞 문장에서 나온다. 그렇지 않다고 하자. 그러면 $u \ne 0$, $v \ne 0$이고, $1$, $u$, $v$는 일차독립이다. 실제로 $c_0 + c_1u + c_2v = 0$이고 $c_2 \ne 0$이면 $v = r + su$인 실수 $r$, $s$가 있고 $v^2 = r^2 + 2rsu + s^2u^2$에서 $2rsu \in \mathbb{R}$이다. $u \notin \mathbb{R}$이므로 $rs = 0$인데, $s = 0$이면 $v \in \mathbb{R} \cap V = \{0\}$이고 $r = 0$이면 $v = su$이므로 모두 가정에 어긋난다. $c_2 = 0$이면 $c_1u \in \mathbb{R}$이므로 $c_1 = 0$이고 $c_0 = 0$이다.

따라서 $u + v$와 $u - v$는 실수가 아니고, 앞에서 본 것처럼 실수 $\alpha_{+}$, $\beta_{+}$, $\alpha_{-}$, $\beta_{-}$가 있어
$$
\begin{aligned}
(u + v)^2 &= 2\alpha_{+}(u + v) - \beta_{+}, \\
(u - v)^2 &= 2\alpha_{-}(u - v) - \beta_{-}
\end{aligned}
$$
이고 $(u + v) - \alpha_{+} \in V$이다. 두 식을 더하면 왼쪽은 $2u^2 + 2v^2 \in \mathbb{R}$이므로
$$
\begin{aligned}
&2(\alpha_{+} + \alpha_{-})u \\
&\quad + 2(\alpha_{+} - \alpha_{-})v \in \mathbb{R}
\end{aligned}
$$
이다. $1$, $u$, $v$가 일차독립이므로 $\alpha_{+} + \alpha_{-} = \alpha_{+} - \alpha_{-} = 0$이고 $\alpha_{+} = 0$이다. 곧 $u + v \in V$이다.

$V$가 부분공간이고 $\mathbb{R} \cap V = \{0\}$이므로 $a = \alpha + v$로 쓰는 방법은 하나뿐이다.

(ii) $u + v \in V$이므로 $uv + vu = (u + v)^2 - u^2 - v^2 \in \mathbb{R}$이다. $\langle u, v \rangle$는 $u$와 $v$ 각각에 대해 선형이고 $u$와 $v$를 바꾸어도 같으며 $\langle v, v \rangle = -v^2 \ge 0$이다. $v^2 = 0$이면 $v = 0$이다.

**2의 증명.** $V = \{0\}$이면 $D = \mathbb{R}$이다. $V \ne \{0\}$이라 하고 $0$이 아닌 $v \in V$를 $\sqrt{\langle v, v \rangle}$로 나누어 $\langle i, i \rangle = 1$, 곧 $i^2 = -1$인 $i \in V$를 얻는다. $V = \mathbb{R}i$이면 $D = \mathbb{R} + \mathbb{R}i$이고, 실수 $x$, $y$에 대하여 복소수 $x + yi$를 $D$의 원소 $x + yi$로 보내는 함수는 $\mathbb{R}$-대수의 동형 $\mathbb{C} \cong D$이다.

$V \ne \mathbb{R}i$라 하고 $w \in V$를 $w \notin \mathbb{R}i$로 잡자. $w' = w - \langle w, i \rangle i$는 $0$이 아니고 $\langle w', i \rangle = 0$이다. $w'$을 $\sqrt{\langle w', w' \rangle}$로 나누어 $j \in V$를 얻는다. $j^2 = -1$이고 $\langle i, j \rangle = 0$이므로 $ij = -ji$이다. $k = ij$라 하자.
$$
\begin{aligned}
k^2 &= i(ji)j = -i^2j^2 = -1, \\
ik &= i^2j = -j, \\
ki &= i(ji) = -i^2j = j, \\
jk &= (ji)j = -ij^2 = i, \\
kj &= ij^2 = -i
\end{aligned}
$$
이다. 따라서 $k \in V$이고 $ik + ki = 0$, $jk + kj = 0$이므로 $i$, $j$, $k$는 서로 직교하고 자신과의 내적이 $1$이다. 그러므로 $i$, $j$, $k$는 일차독립이고, $\mathbb{R} \cap V = \{0\}$이므로 $1$, $i$, $j$, $k$도 일차독립이다.

$V$가 $i$, $j$, $k$로 생성됨을 보이자. 그렇지 않으면 그 생성하는 부분공간에 속하지 않는 $w \in V$가 있고
$$
\begin{aligned}
w' = w &- \langle w, i \rangle i \\
&- \langle w, j \rangle j - \langle w, k \rangle k
\end{aligned}
$$
는 $0$이 아니며 $i$, $j$, $k$와 직교한다. 곧 $w'i = -iw'$, $w'j = -jw'$, $w'k = -kw'$이다. 그런데
$$
\begin{aligned}
w'k &= w'ij = -iw'j \\
&= ijw' = kw'
\end{aligned}
$$
이므로 $2kw' = 0$이고, $k \ne 0$, $w' \ne 0$에 모순이다. 따라서 $1$, $i$, $j$, $k$는 $D$의 기저이다.

$\mathbf{1}$, $\mathbf{i}$, $\mathbf{j}$, $\mathbf{k}$를 차례로 $1$, $i$, $j$, $k$로 보내는 $\mathbb{R}$-선형사상 $\mathbf{H} \to D$는 전단사이고, 위에서 계산한 곱은 사원수의 (3)의 곱과 같으므로 곱셈을 보존한다. 곧 $\mathbb{R}$-대수의 동형이다.

$\mathbb{R}$, $\mathbb{C}$, $\mathbf{H}$의 차원은 $1$, $2$, $4$로 서로 다르고 $\mathbb{R}$-대수의 동형은 차원을 보존하므로, $D$와 동형인 것은 하나뿐이다.

**3의 증명.** $\mathbb{R}$과 $\mathbb{C}$는 체이고 $\mathbf{H}$의 곱셈은 가환이 아니므로 (2)에서 나온다.
:::

## 예시와 반례

:::example[$M_{4 \times 4}(\mathbb{R})$ 안의 나눗셈환]
$D$가 $M_{4 \times 4}(\mathbb{R})$의 부분대수이고 나눗셈환이면 $D$는 유한차원이므로 $\mathbb{R}$, $\mathbb{C}$, $\mathbf{H}$ 가운데 하나와 동형입니다. 셋 다 실제로 나옵니다. $\mathbf{H}$는 자신에 왼쪽에서 곱하는 것으로 $4$차원 공간 $\mathbf{H}$에 작용하기 때문입니다.
:::

:::counterexample[대수적이라는 조건을 빼면 다른 나눗셈대수가 있다]
실수 계수 다항식의 분수로 이루어진 체는 $\mathbb{R}$ 위의 나눗셈대수이지만 (2)의 셋과 동형이 아닙니다. 부정원 $X$에 영다항식이 아닌 다항식 $f$를 대입하면 $f$ 자신이므로 $0$이 되지 않고, 이 체는 유한차원이 아닙니다.
:::

:::counterexample[나눗셈환이라는 조건을 빼면 다른 대수가 있다]
$M_{2 \times 2}(\mathbb{R})$은 $4$차원이고 곱셈이 가환이 아니지만 $\mathbf{H}$와 동형이 아닙니다. $E_{1,2}E_{1,2} = O$이기 때문입니다. 여기서는 $V$에 해당하는 집합이 부분공간도 아닙니다. $E_{1,2}$와 $E_{2,1}$의 제곱은 $O$이지만 $(E_{1,2} + E_{2,1})^2 = I_2$입니다.
:::

## 확인 질문

:::check[$\mathbb{R}$ 위의 $3$차원 나눗셈대수가 없다는 것을 차원만으로 보일 수 있는가?]
그렇습니다. $D$가 $3$차원이고 $a \in D$가 실수가 아니라고 합시다. $a$를 왼쪽에 곱하는 선형사상의 특성다항식은 차수가 $3$이므로 실수인 고윳값 $\lambda$가 있고, $(a - \lambda)v = 0$인 $v \ne 0$이 있습니다. $a - \lambda \ne 0$이므로 나눗셈환이 아닙니다.
:::

:::check[$D = \mathbf{H}$일 때 (1)의 $V$는 무엇인가?]
순허수 사원수 전체 $\mathbf{H}_0$입니다. $\widehat{v}\,\widehat{v} = -\langle v, v \rangle \mathbf{1}$이고, (1)의 내적은 벡터부의 보통 내적입니다.
:::
