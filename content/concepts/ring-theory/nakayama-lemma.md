---
title: 나카야마 보조정리
title_en: Nakayama's Lemma
aliases: [나카야마의 보조정리, 크룰–아즈마야 정리, "Nakayama lemma"]
kind: theorem
field: ring-theory
msc: ["13C05", "13C99"]
level: undergrad
summary: "유한생성 가군 M 과 아이디얼 I 에 대하여 IM 이 M 과 같으면 1 − a 가 M 을 소멸시키는 I 의 원소 a 가 있다. I 의 모든 원소 a 에서 1 − a 가 가역원이면 M 은 영가군이고, 이때 M/IM 의 생성원을 들어 올리면 M 의 생성원이 된다."
requires: [set, function, ring, ring-homomorphism, field, ideal, integers-modulo-n, rational-numbers-field, product-of-finitely-many-ideals, module, submodule, sum-and-intersection-of-submodules, generated-submodule, module-homomorphism, kernel-and-image-of-module-homomorphism, quotient-module, modules-vector-spaces-and-abelian-groups, monic-relation-of-an-endomorphism]
proof: full
sources:
  - ref: stacks-project-algebra
    loc: "Nakayama's lemma 절, lemma-NAK(태그 00DV), algebra.tex:3622–3703"
    checked: original
    note: "(1)은 출처의 (1), (2)는 (2), (3)은 (4)에서 N′ = M 인 경우, (4)는 (8), (6)은 (3)의 앞부분과 (4)이다. 출처는 I 가 Jacobson radical 에 포함된다고 가정하고, 그때 1 + I 의 원소가 가역원임을 다른 보조정리로 얻는다. 이 항목은 '모든 a ∈ I 에서 1 − a 가 가역원'을 바로 가정한다. 출처의 (1)의 증명은 생성원에 대한 계수의 행렬 (δ_ij − z_ij) 의 행렬식과 왼쪽 역행렬 꼴의 행렬을 쓴다. 이 항목은 자기준동형의 모닉 관계식을 항등함수에 쓴다. 예시 '거듭제곱이 0이 되는 아이디얼'의 아이디얼은 출처의 (9)–(12)가 다루는 멱영 아이디얼이다. 출처는 그때 M 이 유한생성이라는 가정 없이 같은 결론을 말한다. '역사와 맥락'의 문장은 이 보조정리에 달린 history 주석이 Matsumura 의 책을 인용한 것을 옮긴 것이다."
  - ref: mathlib4-commutative-algebra
    loc: "Mathlib/RingTheory/Nakayama.lean:56–69 (eq_smul_of_le_smul_of_le_jacobson), 181–206 (exists_sub_one_mem_and_smul_le_of_fg_of_le_sup)"
    checked: original
    note: "첫 정리는 (2)를 넓힌 것이고, 둘째 정리는 (6)의 앞 문장(출처의 P 가 전체 가군인 경우)이다. 이 파일은 Stacks 의 태그 00DV 의 번호를 정리마다 적어 둔다."
status: reviewed
review_note: "2026-12-29 자기 검토(docs/self-review.md)와 지휘자의 확인. 계산과 출처 위치를 다시 확인하고 빠진 단계를 보완했다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$이 단위원을 갖는 [[ring|가환환]], $I$가 $R$의 [[ideal|아이디얼]], $M$이 $R$-[[module|가군]]이라 하자. 곱 $IM$은 [[monic-relation-of-an-endomorphism|자기준동형의 모닉 관계식]]의 것이고, 유한생성과 생성은 [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 것, 가역원은 [[field|가역원과 체]]의 것이다. (1)–(4)에서 $M$은 유한생성 가군이다.

1. $IM = M$이면, 모든 $x \in M$에서 $(1 - a)x = 0_M$인 $a \in I$가 있다. 곧 $(1 - a)M = \{0_M\}$이다.
2. 모든 $a \in I$에서 $1 - a$가 $R$의 가역원이고 $IM = M$이면, $M = \{0_M\}$이다.
3. 모든 $a \in I$에서 $1 - a$가 가역원이고, $N$이 $M = N + IM$인 $M$의 부분가군이면, $M = N$이다.
4. (생성원 들어 올리기) 모든 $a \in I$에서 $1 - a$가 가역원이라 하자. $n$이 $0$ 이상인 정수이고 $x_1, \dots, x_n \in M$에 대하여 $x_1 + IM, \dots, x_n + IM$이 $M/IM$을 생성하면, $x_1, \dots, x_n$은 $M$을 생성한다.
5. (유한생성이라는 가정이 필요하다) $R = \mathbb{Z}$, $I = 2\mathbb{Z}$이고 $M$이 덧셈군 $\mathbb{Q}$를 $\mathbb{Z}$-가군으로 본 것이면, $IM = M$이지만 모든 $a \in I$에서 $(1 - a)M = M \ne \{0\}$이다.
6. (부분가군이 유한생성인 경우) $M$이 유한생성이 아니어도 된다고 하자. $N$, $P$가 $M$의 부분가군이고 $P$가 유한생성이며 $M = N + IP$이면, $(1 - a)M \subseteq N$인 $a \in I$가 있다. 이에 더해 모든 $a \in I$에서 $1 - a$가 가역원이면 $M = N$이다.
:::

:::english
Let $R$ be a commutative ring with identity, $I$ an ideal of $R$ and $M$ an $R$-module. The product $IM$ is that of the entry on the monic relation of an endomorphism. In (1)–(4), $M$ is finitely generated.

1. If $IM = M$, then there is $a \in I$ with $(1 - a)x = 0_M$ for all $x \in M$, that is, $(1 - a)M = \{0_M\}$.
2. If $1 - a$ is a unit of $R$ for every $a \in I$ and $IM = M$, then $M = \{0_M\}$.
3. If $1 - a$ is a unit for every $a \in I$ and $N$ is a submodule of $M$ with $M = N + IM$, then $M = N$.
4. (Lifting generators) Suppose $1 - a$ is a unit for every $a \in I$. If $n \ge 0$ is an integer and $x_1, \dots, x_n \in M$ are such that $x_1 + IM, \dots, x_n + IM$ generate $M/IM$, then $x_1, \dots, x_n$ generate $M$.
5. (Finite generation is needed) If $R = \mathbb{Z}$, $I = 2\mathbb{Z}$ and $M$ is the additive group $\mathbb{Q}$ regarded as a $\mathbb{Z}$-module, then $IM = M$, but $(1 - a)M = M \ne \{0\}$ for every $a \in I$.
6. (When a submodule is finitely generated) Here $M$ need not be finitely generated. If $N$, $P$ are submodules of $M$, $P$ is finitely generated and $M = N + IP$, then there is $a \in I$ with $(1 - a)M \subseteq N$. If moreover $1 - a$ is a unit for every $a \in I$, then $M = N$.
:::

## 직관

$IM = M$이라는 것은 $M$의 원소를 모두 "$I$의 원소를 곱해 섞은 것"으로 다시 쓸 수 있다는 뜻입니다. $M$의 생성원 $x_1, \dots, x_n$도 스스로를 그렇게 다시 씁니다. 생성원이 하나뿐이면 $x_1 = ax_1$($a \in I$)이고 옮기면 $(1 - a)x_1 = 0$입니다. $1 - a$가 가역원이면 $x_1 = 0$입니다. 생성원이 여럿이면 식 여러 개를 하나로 줄여야 하는데, 그 일을 자기준동형의 모닉 관계식이 해 줍니다. 항등함수는 $\varphi(M) = M \subseteq IM$을 만족하는 자기준동형이므로 관계식의 $\varphi^e$가 모두 항등함수가 되고, 식 전체가 $(1 - a)x = 0$ 하나로 모입니다.

$1 - a$가 모두 가역원이라는 가정은 $I$의 원소가 "작다"는 말로 읽을 수 있습니다. 실수에서 $|a| < 1$이면 $1 - a$로 나눌 수 있는 것과 비슷합니다. 이 비유는 가정의 뜻만 전하고, 여기에는 절댓값도 극한도 없습니다. (3)과 (4)는 작은 오차는 무시해도 된다는 말이 됩니다. $N$이 $M$을 $IM$만큼의 오차를 두고 채우면 $N$은 이미 $M$을 다 채웁니다. 그래서 $M/IM$이라는 더 간단한 가군에서 생성원을 찾은 뒤 그대로 들어 올릴 수 있습니다.

이런 가정이 성립하는 대표적인 경우는 가역원이 아닌 원소 전체가 아이디얼을 이루는 환에서 $I$가 그 아이디얼인 경우와, $I$의 어떤 거듭제곱이 $\{0\}$인 경우입니다. 앞의 경우 $1 - a$와 $a$가 모두 $I$에 들면 $1$도 $I$에 들어 어긋나고, 뒤의 경우는 예시 '거듭제곱이 0이 되는 아이디얼'에 있습니다.

## 증명

:::idea
항등함수에 자기준동형의 모닉 관계식을 쓰면 $(1 + a_{D-1} + \cdots + a_0)x = 0$이고 모든 $a_e$는 $I$에 든다. 나머지는 이것을 몫가군 $M/N$에 쓴 것이다.
:::

:::hint
관계식의 계수 $a_e$는 $I^{D-e}$에 들고 $e \le D - 1$이다.
:::

:::hint
$M = N + IM$이면 몫가군 $M/N$에서 $I(M/N)$은 무엇인가?
:::

:::proof
**1.** $\varphi$를 $M$의 항등함수라 하면 $\varphi(M) = M = IM$이다. [[monic-relation-of-an-endomorphism|자기준동형의 모닉 관계식]]의 (2)에 의해 $D \ge 1$과 $a_e \in I^{D-e}$($0 \le e \le D - 1$)가 있어 모든 $x \in M$에서 $x + \sum_{e=0}^{D-1} a_ex = 0_M$이다. $D - e \ge 1$이므로 [[product-of-finitely-many-ideals|아이디얼의 유한 곱과 거듭제곱]]의 (6)의 (ii)에 의해 $a_e \in I^{D-e} \subseteq I$이다. $a = -\sum_{e=0}^{D-1} a_e$로 두면 $a \in I$이고 모든 $x \in M$에서 $(1 - a)x = 0_M$이다.

**2.** (1)의 $a$를 잡으면 $1 - a$가 가역원이므로 모든 $x \in M$에서 $x = (1 - a)^{-1}(1 - a)x = 0_M$이다.

**6.** $\pi_N : M \to M/N$이 표준 준동형이라 하자. 자기준동형의 모닉 관계식의 (1)의 (i)에 의해 $IP \subseteq P$이므로 $M = N + IP \subseteq N + P$이고, 따라서 $\pi_N(P) = M/N$이다. [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 (4)에 의해 $M/N = \pi_N(P)$는 유한생성이다. $y \in N$, $z \in IP$이면 $\pi_N(y + z) = \pi_N(z)$이므로 $M/N = \pi_N(IP)$이고, 자기준동형의 모닉 관계식의 (1)의 (iii)을 $\pi_N$의 $P$로의 제한에 쓰면 $\pi_N(IP) = I\pi_N(P) = I(M/N)$이다. 따라서 $I(M/N) = M/N$이고, (1)에 의해 $(1 - a)(M/N) = \{N\}$인 $a \in I$가 있다. [[quotient-module|몫가군]]의 (2)에 의해 이것은 모든 $x \in M$에서 $(1 - a)x \in N$이라는 뜻이다. 모든 $a \in I$에서 $1 - a$가 가역원이면 (2)에 의해 $M/N$은 영가군이고 $M = N$이다.

**3.** (6)에서 $P = M$으로 둔다.

**4.** $N = \operatorname{span}_R(x_1, \dots, x_n)$이라 하자. $x \in M$이면 가정에 의해 $x + IM = \sum_{k=1}^{n} r_k(x_k + IM)$인 $r_1, \dots, r_n \in R$이 있고, 몫가군의 (2)에 의해 $x - \sum_{k=1}^{n} r_kx_k \in IM$이다. 따라서 $M = N + IM$이고 (3)에 의해 $M = N$이다.

**5.** $x \in \mathbb{Q}$이면 $x = 2 \cdot \frac{x}{2} \in IM$이므로 $IM = M$이다. $a \in 2\mathbb{Z}$이면 $1 - a$는 홀수이므로 $0$이 아니고, 모든 $x \in \mathbb{Q}$에서 $x = (1 - a) \cdot \frac{x}{1 - a}$이므로 $(1 - a)M = M$이다. $\mathbb{Q} \ne \{0\}$이다.
:::

## 예시와 반례

:::example[거듭제곱이 0이 되는 아이디얼]
$I^m = \{0\}$인 자연수 $m$이 있으면 $a \in I$에서 $a^m = 0$이고
$$
\begin{aligned}
&(1 - a)(1 + a + \cdots + a^{m-1}) \\
&\quad = 1 - a^m = 1
\end{aligned}
$$
이므로 $1 - a$는 가역원입니다. 예를 들어 $R = \mathbb{Z}_8$, $I = [2]\mathbb{Z}_8$이면 $I^3 = \{[0]\}$입니다. $R$-가군 $M = R^2$와 $x_1 = ([1], [2])$, $x_2 = ([4], [3])$을 봅시다. $IM$은 두 성분이 모두 짝수인 것 전체이고, $M/IM$에서 $x_1$과 $([1], [0])$, $x_2$와 $([0], [1])$이 같은 잉여류를 냅니다. 이 둘이 $M/IM$을 생성하므로 (4)에 의해 $x_1$, $x_2$는 $M$을 생성합니다. 직접 확인하면 $[3]x_1 - [2]x_2 = ([-5], [0]) = [3]([1], [0])$이고 $[3]$은 $\mathbb{Z}_8$의 가역원이므로 $([1], [0])$이 나오고, 이어서 $x_2 - [4]([1], [0]) = ([0], [3])$에서 $([0], [1])$이 나옵니다.
:::

:::example[1 − a 가 가역원이 아닐 때 (1)이 주는 것]
$R = \mathbb{Z}$, $M = \mathbb{Z}_3$, $I = 2\mathbb{Z}$이면 $[1] = 4 \cdot [1]$, $4 \in I$이므로 $IM = M$입니다. $M \ne \{[0]\}$이지만 (1)과 어긋나지 않습니다. $a = 4 \in I$에서 $1 - a = -3$이고 $-3 \cdot M = \{[0]\}$입니다. (2)를 쓸 수 없는 것은 $4 \in I$에서 $1 - 4 = -3$이 $\mathbb{Z}$의 가역원이 아니기 때문입니다.
:::

:::counterexample[생성원 들어 올리기에서 가역원 가정을 빼면]
$R = M = \mathbb{Z}$, $I = 2\mathbb{Z}$이고 $x_1 = 3$이라 합시다. $M/IM = \mathbb{Z}/2\mathbb{Z}$는 $3 + 2\mathbb{Z}$로 생성되지만 $3$은 $\mathbb{Z}$를 생성하지 않습니다. $4 \in I$에서 $1 - 4 = -3$이 가역원이 아니므로 (4)의 가정이 성립하지 않습니다. (6)의 앞 문장은 여전히 성립합니다. $N = 3\mathbb{Z}$, $P = \mathbb{Z}$이면 $\mathbb{Z} = 3\mathbb{Z} + 2\mathbb{Z}$이고, $a = 4$에서 $(1 - 4)\mathbb{Z} = 3\mathbb{Z} \subseteq N$입니다.
:::

## 역사와 맥락

The Stacks project 는 이 보조정리 앞에 Matsumura 의 책의 문장을 옮겨 적습니다. 그 문장에 따르면 이 보조정리는 나카야마, 아즈마야, 크룰에 의한 것이고 누가 먼저인지는 분명하지 않으며, 보통 나카야마의 보조정리라 부르지만 나카야마는 그 이름을 좋아하지 않았다고 합니다.

## 확인 질문

:::check[(4)에서 M 이 유한생성이라는 가정은 M/IM 이 유한생성이라는 것에서 나오지 않는가?]
나오지 않습니다. $M/IM$이 유한생성이어도 $M$은 아닐 수 있습니다. (5)의 $\mathbb{Q}$에서는 $M/IM$이 영가군이어서 길이 $0$인 열로 생성되지만 $\mathbb{Q}$는 유한생성이 아닙니다. 유한생성이었다면 (1)에 의해 $(1 - a)\mathbb{Q} = \{0\}$인 $a \in 2\mathbb{Z}$가 있어야 합니다. 다만 이 예에서는 $1 - a$가 모두 가역원인 것도 아닙니다. 가역원 가정까지 성립하면서 유한생성만 빠진 예를 보려면, 분모가 홀수인 유리수 전체의 환 $R$과 $I = 2R$, $R$-가군 $\mathbb{Q}$를 보면 됩니다. 분모가 홀수인 분수로 $1 - 2r$을 쓰면 분자도 홀수이므로 $1 - 2r$은 $R$의 가역원이고, $I\mathbb{Q} = \mathbb{Q} \ne \{0\}$입니다.
:::

:::check[I = R 이면 (1)은 무엇을 말하는가?]
$IM = M$은 늘 성립하고, $a = 1$로 두면 $(1 - a)M = 0M = \{0_M\}$이므로 (1)은 아무 정보도 주지 않습니다. (2)의 가정은 $1 - 1 = 0$이 가역원이 아니므로 성립하지 않습니다.
:::
