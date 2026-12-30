---
title: 소수를 법으로 하는 직선이 정하는 격자
title_en: Lattices from Lines Modulo a Prime
aliases: [법 p 의 직선과 격자, 합동으로 정한 격자, 격자점 개수의 평균, lattices from lines modulo p, averaging over lattices modulo p]
kind: theorem
field: convex-geometry
msc: ["11H31", "11H06"]
level: undergrad
summary: "소수 p 를 법으로 한 벡터 a 의 배수와 합동인 정수점들은 여부피가 p 의 n − 1 제곱인 격자를 이룬다. 이런 격자는 (pⁿ − 1)/(p − 1) 개이고 p 를 법으로 0 이 아닌 정수점은 그 가운데 꼭 하나에 든다. 따라서 유한개의 정수점이 이 격자들에 드는 개수의 평균을 셀 수 있다."
proof: full
requires: [prime-number, divisibility, congruence-arithmetic, congruence-is-an-equivalence-relation, power-of-a-real-number, order-properties-of-reals, subgroup, finite-set, congruence-modulo-n, lattice-in-rn, lagrange-theorem, euclids-lemma, inverse-modulo-n, counting-by-fibres]
sources:
  - ref: cohn-packing-coding-ground-states
    loc: "6절, 지겔의 평균값 정리의 문단, pp.13–14"
    checked: original
    note: "여부피가 1 인 격자 전체에 걸친 평균에 대한 지겔의 평균값 정리를 적고, 까닭으로 SL_n(ℝ) 로 변하지 않는 측도가 상수배를 빼고 하나라는 줄거리를 든다. (3)은 유한 개의 격자에 걸친 평균으로, 같은 구실을 하는 것을 개수를 세어 얻는다."
  - ref: peikert-lattices-in-cryptography
    loc: "13강 LWE as a Lattice Problem 소절, src/lec13 - Learning With Errors.tex:139–142"
    checked: original
    note: "q 를 법으로 행렬 A 의 행들의 일차결합과 합동인 정수점 전체를 격자로 정한다. q = p 가 소수이고 A 의 행이 a 하나뿐이면 𝔏_{p,a} 이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $p$는 [[prime-number|소수]]이다. $x, y \in \mathbb{Z}^n$이 $x \equiv y \pmod p$라는 것은 모든 성분이 $p$를 법으로 [[congruence-modulo-n|합동]]이라는 뜻이다. $\mathbb{R}^n$의 격자와 여부피는 [[lattice-in-rn|ℝⁿ 의 격자]]의 것이다. $a \in \mathbb{Z}^n$이고 $a \not\equiv 0 \pmod p$일 때
$$
\begin{aligned}
\mathfrak{L}_{p,a} = \{x \in \mathbb{Z}^n :\ &x \equiv ta \pmod p \\
&\text{인 정수 } t\text{가 있다}\}
\end{aligned}
$$
로 두고, 이런 $\mathfrak{L}_{p,a}$ 전체의 집합을 $\mathcal{M}_{p}$로 쓴다.

1. (격자) $\mathfrak{L}_{p,a}$는 $\mathbb{R}^n$의 격자이고 $\operatorname{covol}(\mathfrak{L}_{p,a}) = p^{n-1}$이다.
2. (나누기) $x \in \mathbb{Z}^n$이고 $x \not\equiv 0 \pmod p$이면 $x$가 드는 $\mathcal{M}_p$의 원소는 $\mathfrak{L}_{p,x}$ 하나뿐이다. $\mathcal{M}_p$는 유한집합이고 원소의 개수는 $\dfrac{p^n - 1}{p - 1}$이다.
3. (평균) $D$가 $\mathbb{Z}^n$의 유한 부분집합이고 모든 $x \in D$에서 $x \not\equiv 0 \pmod p$이면
   $$
   \sum_{\mathfrak{L} \in \mathcal{M}_p} |D \cap \mathfrak{L}| = |D|
   $$
   이다. 따라서 $|D \cap \mathfrak{L}| \le \dfrac{p - 1}{p^n - 1}|D|$인 $\mathfrak{L} \in \mathcal{M}_p$가 있다.
:::

:::english
$n$ is a natural number and $p$ is a prime. For $x, y \in \mathbb{Z}^n$, $x \equiv y \pmod p$ means that all entries are congruent modulo $p$. Lattices in $\mathbb{R}^n$ and covolumes are as in the corresponding entry. For $a \in \mathbb{Z}^n$ with $a \not\equiv 0 \pmod p$ put
$$
\begin{aligned}
\mathfrak{L}_{p,a} = \{x \in \mathbb{Z}^n :\ &x \equiv ta \pmod p \\
&\text{for some integer } t\},
\end{aligned}
$$
and let $\mathcal{M}_p$ be the set of all these $\mathfrak{L}_{p,a}$.

1. (Lattices) $\mathfrak{L}_{p,a}$ is a lattice in $\mathbb{R}^n$ and $\operatorname{covol}(\mathfrak{L}_{p,a}) = p^{n-1}$.
2. (Partition) If $x \in \mathbb{Z}^n$ and $x \not\equiv 0 \pmod p$, then $\mathfrak{L}_{p,x}$ is the only element of $\mathcal{M}_p$ containing $x$. The set $\mathcal{M}_p$ is finite with $\dfrac{p^n - 1}{p - 1}$ elements.
3. (Average) If $D$ is a finite subset of $\mathbb{Z}^n$ with $x \not\equiv 0 \pmod p$ for all $x \in D$, then
   $$
   \sum_{\mathfrak{L} \in \mathcal{M}_p} |D \cap \mathfrak{L}| = |D|.
   $$
   Hence $|D \cap \mathfrak{L}| \le \dfrac{p - 1}{p^n - 1}|D|$ for some $\mathfrak{L} \in \mathcal{M}_p$.
:::

## 직관

정수점을 $p$를 법으로 보면 성분이 $0$부터 $p - 1$까지인 $p^n$개의 점만 남습니다. 이 유한한 공간에서 원점을 지나는 직선은 한 벡터 $a$의 배수 $p$개로 이루어지고, 원점을 뺀 나머지 점들은 이 직선들로 남김없이, 겹치지 않게 나뉩니다. $\mathfrak{L}_{p,a}$는 $a$를 지나는 직선 위로 내려오는 정수점을 모두 모은 것입니다.

원점이 아닌 점은 저마다 직선 하나에만 있으므로, 점 여러 개를 주면 직선들이 그것을 나누어 갖습니다. 나누어 갖는 몫의 평균은 전체를 직선의 수로 나눈 것이고, 평균보다 많지 않게 갖는 직선이 적어도 하나 있습니다. 어느 직선인지 알지 못해도 있다는 것은 압니다. 조밀한 격자가 있다는 것을 격자를 보여 주지 않고 증명할 때 이 세기를 씁니다.

## 증명

:::idea
(1)은 $p\mathbb{Z}^n \subseteq \mathfrak{L}_{p,a} \subseteq \mathbb{Z}^n$에서 지표를 셉니다. (2)의 열쇠는 $p$를 법으로 $0$이 아닌 $t$가 역원을 갖는다는 것입니다.
:::

:::hint
$x \equiv ta$이고 $t \not\equiv 0$이면 $a$를 $x$의 배수로 적을 수 있습니까?
:::

:::proof
**1의 증명.** $x \equiv ta$이고 $y \equiv ua$이면 $x - y \equiv (t - u)a$이므로 $\mathfrak{L}_{p,a}$는 $\mathbb{Z}^n$의 부분군이고, $t = 0$을 쓰면 $p\mathbb{Z}^n \subseteq \mathfrak{L}_{p,a}$이다. $p\mathbb{Z}^n$은 $pe_1, \dots, pe_n$이 정하는 격자이고 여부피는 $p^n$이다. $\mathbb{Z}^n$에서 $p\mathbb{Z}^n$의 [[lagrange-theorem|지표]]가 유한하므로 $\mathfrak{L}_{p,a}$의 지표도 유한하고, 격자의 (2)의 (i)에 의해 $\mathfrak{L}_{p,a}$는 격자이다.

$\mathfrak{L}_{p,a}$에서 $p\mathbb{Z}^n$의 지표를 센다. 모든 $x \in \mathfrak{L}_{p,a}$는 $t \in \{0, \dots, p - 1\}$인 어떤 $ta$와 합동이므로 잉여류는 많아야 $p$개이다. $ta \equiv ua$이고 $0 \le u \le t \le p - 1$이면 $p$로 나누어떨어지지 않는 $a$의 성분 $a_i$에서 $p \mid (t - u)a_i$이고, [[euclids-lemma|유클리드 보조정리]]에 의해 $p \mid t - u$이므로 $t = u$이다. 따라서 지표는 $p$이다. 격자의 (2)의 (i)에 의해 $p^n = p \cdot \operatorname{covol}(\mathfrak{L}_{p,a})$이다.

**2의 증명.** $x \in \mathfrak{L}_{p,x}$이다. $x \in \mathfrak{L}_{p,a}$이고 $x \equiv ta$라 하자. $x \not\equiv 0$이므로 $p \nmid t$이고, $p$가 소수이므로 $\gcd(t, p) = 1$이다. [[inverse-modulo-n|법 n에 대한 역원]]의 (1)에 의해 $st \equiv 1 \pmod p$인 정수 $s$가 있고 $a \equiv sx$이다. $x \equiv ta$에서 $\mathfrak{L}_{p,x} \subseteq \mathfrak{L}_{p,a}$이고 $a \equiv sx$에서 $\mathfrak{L}_{p,a} \subseteq \mathfrak{L}_{p,x}$이므로 둘은 같다.

$V$를 성분이 모두 $\{0, \dots, p - 1\}$에 드는 $0$이 아닌 정수점 전체의 집합이라 하면 $|V| = p^n - 1$이고, $V$의 두 점은 다르면 합동이 아니다. $a$와 합동인 $V$의 점을 쓸 수 있으므로 $\mathcal{M}_p = \{\mathfrak{L}_{p,x} : x \in V\}$이고 이것은 유한집합이다. (1)의 증명에 의해 $\mathfrak{L}_{p,a}$에 드는 $V$의 점은 $a, 2a, \dots, (p-1)a$와 하나씩 합동인 $p - 1$개이다. $x$를 $\mathfrak{L}_{p,x}$로 보내는 함수 $V \to \mathcal{M}_p$의 섬유는 $V \cap \mathfrak{L}$이므로 [[counting-by-fibres|섬유로 나누어 세기]]의 (3)에 의해 $p^n - 1 = (p - 1)|\mathcal{M}_p|$이다.

**3의 증명.** $x$를 $\mathfrak{L}_{p,x}$로 보내는 함수 $D \to \mathcal{M}_p$를 생각하자. (2)에 의해 $\mathfrak{L}$ 위의 섬유는 $D \cap \mathfrak{L}$이므로 섬유로 나누어 세기의 (2)가 등식이다. 모든 $\mathfrak{L} \in \mathcal{M}_p$에서 $|D \cap \mathfrak{L}|$이 $\frac{p - 1}{p^n - 1}|D|$보다 크면 그 합은 $|D|$보다 커서 모순이다.
:::

## 예시와 반례

:::example[$n = 2$, $p = 3$]
격자는 $\frac{9 - 1}{2} = 4$개이고 $a$를 $(1, 0)$, $(0, 1)$, $(1, 1)$, $(1, 2)$로 잡으면 됩니다. 앞의 둘은 $1 \times 3$ 직사각 격자이고, $\mathfrak{L}_{3,(1,1)}$은 $(1, 1)$과 $(2, -1)$이 정하는 격자입니다. 네 격자의 여부피는 모두 $3$입니다. $D = \{(1, 0), (0, 1), (-1, 0), (0, -1)\}$이면 앞의 둘이 두 점씩 갖고 뒤의 둘은 하나도 갖지 않습니다. 평균은 $1$입니다.
:::

:::counterexample[소수가 아닌 법]
$p$를 소수가 아닌 $4$로 바꾸면 (2)는 거짓입니다. $n = 2$에서 $a = (1, 0)$과 $b = (1, 2)$의 배수를 $4$를 법으로 모으면 $2a \equiv (2, 0)$이고 $2b \equiv (2, 0)$입니다. $(2, 0)$은 서로 다른 두 격자에 모두 듭니다. $2$가 $4$를 법으로 역원을 갖지 않기 때문입니다.
:::

## 확인 질문

:::check[$n = 1$이면 (1)–(3)은 무엇을 말하는가?]
$p$로 나누어떨어지지 않는 $a$의 배수는 $p$를 법으로 모든 수가 되므로 $\mathfrak{L}_{p,a} = \mathbb{Z}$입니다. 여부피는 $p^0 = 1$이고 $\mathcal{M}_p$의 원소는 $\frac{p - 1}{p - 1} = 1$개입니다. 평균은 $|D|$입니다.
:::

:::check[(3)에서 $x \not\equiv 0 \pmod p$라는 가정을 빼면 어디가 틀리는가?]
$x \equiv 0$인 점은 $t = 0$에 의해 $\mathcal{M}_p$의 모든 격자에 듭니다. 그런 점 하나는 합에 $1$이 아니라 $|\mathcal{M}_p|$를 보탭니다. 그래서 등식의 왼쪽이 $|D|$보다 커집니다. $n = 1$이면 $|\mathcal{M}_p| = 1$이라 차이가 없습니다.
:::
