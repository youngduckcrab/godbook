---
title: 채널 용량
title_en: Channel Capacity
aliases: [채널의 용량, 용량에 닿는 입력 분포, channel capacity, capacity of a channel, capacity-achieving input distribution]
kind: theorem
proof: full
field: information-theory
msc: ["94A15", "94A40"]
level: undergrad
summary: 채널 W 의 용량 Cap(W)를 입력 분포를 바꾸며 얻는 상호정보량의 최댓값으로 정의하고, 최댓값이 정말로 있다는 것을 콤팩트성으로 증명한다. 용량은 0 이상이고 두 알파벳의 크기의 로그 이하이며, 0 인 채널과 입력 알파벳의 크기의 로그와 같은 채널이 어떤 것인지 행의 조건으로 적는다.
requires: [set, function, function-composition, injective-surjective-bijective, inverse-function, finite-set, number-of-elements-is-unique, order-properties-of-reals, sum-over-a-finite-set, natural-logarithm, uniform-distribution, integers-modulo-n, convex-set, matrix-game, heine-borel-in-rn, entropy-of-a-finite-distribution, bounds-of-entropy, discrete-memoryless-channel, mutual-information-of-a-channel]
sources:
  - ref: infotheo-rocq-formalization
    loc: "information_theory/channel.v:346–347; information_theory/channel_coding_converse.v:36–41"
    checked: original
    note: "channel.v 는 용량을 상호정보량의 값 전체의 집합의 상한으로 정의한다(capacity). 이 항목은 최댓값으로 정의하고, 최댓값이 있다는 것을 (1)에서 증명한다. 상한은 최댓값이 있으면 그 최댓값이므로 두 정의는 같은 수를 준다. 출처의 로그는 밑이 2 이므로 출처의 용량은 이 항목의 것을 ln 2 로 나눈 수이다. channel_coding_converse.v 는 그 집합이 위로 유계라는 것을 정리의 가정으로 두고, 이 항목의 (2)는 그 위 끝을 준다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
채널, 행, 입력 분포, 출력 분포 $pW$는 [[discrete-memoryless-channel|유한 채널과 n번 쓰는 채널]]의 것이고, 입력 분포와 채널의 상호정보량 $\operatorname{I}(p; W)$는 [[mutual-information-of-a-channel|입력 분포와 채널의 상호정보량]]의 것이며, $\operatorname{PM}(A)$는 [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 것이다. $\ln$은 [[natural-logarithm|자연로그]]이고 원소의 개수 $|A|$는 실수로 본다. 아래에서 $A$, $B$는 공집합이 아닌 유한집합이고 $W$는 $A$에서 $B$로의 채널이다.

**채널 용량.** 아래 (1)에 의해 실수의 집합 $\{\operatorname{I}(p; W) : p \in \operatorname{PM}(A)\}$에는 가장 큰 원소가 있다. 이것을
$$
\operatorname{Cap}(W) = \max_{p \in \operatorname{PM}(A)} \operatorname{I}(p; W)
$$
로 쓰고 채널 $W$의 **용량**(capacity)이라 한다. $\operatorname{I}(p; W) = \operatorname{Cap}(W)$인 입력 분포 $p$를 채널 $W$의 **용량에 닿는 입력 분포**라 한다. 비트로 센 용량은 $\operatorname{Cap}(W)$를 $\ln 2$로 나눈 것이다.

다음이 성립한다.

1. (최댓값이 있다) 모든 $p \in \operatorname{PM}(A)$에서 $\operatorname{I}(p; W) \le \operatorname{I}(p^*; W)$인 $p^* \in \operatorname{PM}(A)$가 있다. 용량에 닿는 입력 분포 전체의 집합은 [[convex-set|볼록집합]]이다. 곧 $p$, $p'$이 용량에 닿고 $0 \le t \le 1$이면 $(1 - t)p + tp'$도 용량에 닿는다.
2. (범위) $0 \le \operatorname{Cap}(W) \le \ln |A|$이고 $\operatorname{Cap}(W) \le \ln |B|$이다. 특히 $|A| = 1$이거나 $|B| = 1$이면 $\operatorname{Cap}(W) = 0$이다.
3. (용량이 $0$인 채널) $\operatorname{Cap}(W) = 0$인 것은 정확히 모든 $a, a' \in A$에서 $W(a, \cdot) = W(a', \cdot)$일 때이다.
4. (용량이 $\ln |A|$인 채널) $\operatorname{Cap}(W) = \ln |A|$인 것은 정확히 서로 다른 모든 $a, a' \in A$와 모든 $b \in B$에서 $W(a, b)$와 $W(a', b)$ 가운데 적어도 하나가 $0$일 때이다. 이때 용량에 닿는 입력 분포는 균등 분포 하나뿐이다. 특히 잡음 없는 채널의 용량은 $\ln |A|$이다.
5. (입력을 함수로 넣기) $C$가 공집합이 아닌 유한집합이고 $f : C \to A$가 함수이며 $V(c, b) = W(f(c), b)$이면 $\operatorname{Cap}(V) \le \operatorname{Cap}(W)$이다. $f$가 전사이면 $\operatorname{Cap}(V) = \operatorname{Cap}(W)$이다.
6. (이름 바꾸기) $A'$, $B'$이 유한집합이고 $\varphi : A' \to A$, $\psi : B' \to B$가 전단사이며 $V(a', b') = W(\varphi(a'), \psi(b'))$이면 $\operatorname{Cap}(V) = \operatorname{Cap}(W)$이다.
:::

:::english
Channels, rows, input distributions and output distributions $pW$ are as in the entry on finite channels and $n$ uses of a channel, the mutual information $\operatorname{I}(p; W)$ of an input distribution and a channel is as in the entry of that name, and $\operatorname{PM}(A)$ is as in the entry on the entropy of a finite probability distribution. $\ln$ is the natural logarithm, and the number of elements $|A|$ is regarded as a real number. Below, $A$, $B$ are nonempty finite sets and $W$ is a channel from $A$ to $B$.

**Channel capacity.** By (1) below, the set of real numbers $\{\operatorname{I}(p; W) : p \in \operatorname{PM}(A)\}$ has a largest element. It is written
$$
\operatorname{Cap}(W) = \max_{p \in \operatorname{PM}(A)} \operatorname{I}(p; W)
$$
and called the **capacity** of the channel $W$. An input distribution $p$ with $\operatorname{I}(p; W) = \operatorname{Cap}(W)$ is called a **capacity-achieving input distribution** of the channel $W$. The capacity measured in bits is $\operatorname{Cap}(W)$ divided by $\ln 2$.

The following hold.

1. (The maximum exists) There is $p^* \in \operatorname{PM}(A)$ with $\operatorname{I}(p; W) \le \operatorname{I}(p^*; W)$ for all $p \in \operatorname{PM}(A)$. The set of all capacity-achieving input distributions is convex; that is, if $p$, $p'$ are capacity-achieving and $0 \le t \le 1$, then so is $(1 - t)p + tp'$.
2. (Range) $0 \le \operatorname{Cap}(W) \le \ln |A|$ and $\operatorname{Cap}(W) \le \ln |B|$. In particular $\operatorname{Cap}(W) = 0$ if $|A| = 1$ or $|B| = 1$.
3. (Channels of capacity $0$) $\operatorname{Cap}(W) = 0$ exactly when $W(a, \cdot) = W(a', \cdot)$ for all $a, a' \in A$.
4. (Channels of capacity $\ln |A|$) $\operatorname{Cap}(W) = \ln |A|$ exactly when, for all distinct $a, a' \in A$ and all $b \in B$, at least one of $W(a, b)$ and $W(a', b)$ is $0$. In that case the uniform distribution is the only capacity-achieving input distribution. In particular the capacity of the noiseless channel is $\ln |A|$.
5. (Feeding the input through a function) If $C$ is a nonempty finite set, $f : C \to A$ is a function and $V(c, b) = W(f(c), b)$, then $\operatorname{Cap}(V) \le \operatorname{Cap}(W)$. If $f$ is surjective, then $\operatorname{Cap}(V) = \operatorname{Cap}(W)$.
6. (Renaming) If $A'$, $B'$ are finite sets, $\varphi : A' \to A$ and $\psi : B' \to B$ are bijections, and $V(a', b') = W(\varphi(a'), \psi(b'))$, then $\operatorname{Cap}(V) = \operatorname{Cap}(W)$.
:::

## 직관

채널은 장비가 정해 주는 것이라 바꿀 수 없지만, 어떤 글자를 얼마나 자주 보낼지는 보내는 쪽이 정할 수 있습니다. 잘 전해지는 글자를 더 자주 보내면 받는 쪽이 얻는 정보가 늘어날 수 있습니다. 그렇다고 한 글자만 보내면 아무것도 알릴 수 없으니, 글자를 고르게 섞는 것과 잘 전해지는 글자를 쓰는 것 사이에서 균형을 잡아야 합니다. 이렇게 입력 분포를 가장 좋게 골랐을 때의 상호정보량이 용량입니다.

최댓값을 정의로 쓰려면 최댓값이 있다는 것을 먼저 보여야 합니다. 입력 분포는 무한히 많으므로 하나씩 견주어 볼 수 없습니다. 글자가 $s$개이면 입력 분포는 $\mathbb{R}^s$의 점이고, 그 전체는 닫혀 있고 유계인 집합입니다. 상호정보량은 그 위의 연속함수이므로 최댓값이 있습니다.

정의가 약속하는 것은 가장 큰 값이지 가장 좋은 입력 분포 하나가 아닙니다. 행이 모두 같은 채널에서는 모든 입력 분포가 용량 $0$에 닿습니다.

## 증명

:::idea
$\operatorname{PM}(A)$를 $\mathbb{R}^s$의 콤팩트 부분집합 $\operatorname{Mix}_s$로 옮겨 연속함수의 최대·최소를 쓴다. (3)과 (4)는 균등한 입력 분포를 시험해 보면 된다.
:::

:::hint
(5)에서 $f$가 전사이면, $A$ 위의 분포가 $a$에 주는 확률을 $f(c) = a$인 $c$들에게 똑같이 나누어 준다.
:::

:::proof
[[mutual-information-of-a-channel|입력 분포와 채널의 상호정보량]]의 번호를 "정보량의 (4)"처럼, [[bounds-of-entropy|엔트로피의 범위]]의 번호를 "범위의 (2)"처럼, [[sum-over-a-finite-set|유한집합 위의 합]]의 번호를 "합의 (4)"처럼 쓴다. $\hat{p}$를 $A$ 위의 균등 분포라 하자. $\operatorname{supp} \hat{p} = A$이다.

**(1)의 증명.** $s = |A|$라 하고 전단사 $h : \{1, \dots, s\} \to A$를 하나 정하자. $A$가 공집합이 아니므로 $s \ge 1$이다. [[matrix-game|행렬 게임]]의 (1)에 의해 $\operatorname{Mix}_s$는 $e_1$을 원소로 갖는 $\mathbb{R}^s$의 콤팩트 부분집합이다. 정보량의 (8)에 의해 $u$에서의 값이 $\operatorname{I}(p_u; W)$인 함수는 $\operatorname{Mix}_s$에서 연속이므로, [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (4)에 의해 모든 $u \in \operatorname{Mix}_s$에서 $\operatorname{I}(p_u; W) \le \operatorname{I}(p_v; W)$인 $v \in \operatorname{Mix}_s$가 있다. $\operatorname{PM}(A)$의 모든 원소는 어떤 $p_u$이므로 $p^* = p_v$로 두면 된다.

$p$, $p'$이 용량에 닿고 $0 \le t \le 1$이면, 정보량의 (5)에 의해 $\operatorname{I}((1 - t)p + tp'; W) \ge \operatorname{Cap}(W)$이다. 왼쪽은 최댓값 이하이므로 등호가 성립한다.

**(2)의 증명.** 정보량의 (4)에 의해 모든 $p$에서 $0 \le \operatorname{I}(p; W) \le \ln |A|$이고 $\operatorname{I}(p; W) \le \ln |B|$이다. 최댓값은 이 값들 가운데 하나이다. $|A| = 1$이거나 $|B| = 1$이면 $\ln 1 = 0$이 위 끝이 된다.

**(3)의 증명.** 모든 행이 같으면 정보량의 (4)의 (i)에 의해 모든 $p$에서 $\operatorname{I}(p; W) = 0$이므로 $\operatorname{Cap}(W) = 0$이다. 거꾸로 $\operatorname{Cap}(W) = 0$이면 $0 \le \operatorname{I}(\hat{p}; W) \le 0$이고, $\operatorname{supp} \hat{p} = A$이므로 정보량의 (4)의 (i)에 의해 모든 행이 같다.

**(4)의 증명.** 진술의 조건이 성립한다고 하자. 정보량의 (4)의 (ii)와 범위의 (2)에 의해 $\operatorname{I}(\hat{p}; W) = \operatorname{H}(\hat{p}) = \ln |A|$이고, (2)에 의해 $\operatorname{Cap}(W) = \ln |A|$이다. 거꾸로 $\operatorname{Cap}(W) = \ln |A|$이고 $p$가 용량에 닿는 입력 분포라 하자. 정보량의 (4)의 (ii)에 의해
$$
\ln |A| = \operatorname{I}(p; W) \le \operatorname{H}(p) \le \ln |A|
$$
이므로 두 부등호가 모두 등호이다. 범위의 (2)에 의해 $p = \hat{p}$이고, $\operatorname{I}(\hat{p}; W) = \operatorname{H}(\hat{p})$이므로 정보량의 (4)의 (ii)에 의해 진술의 조건이 $\operatorname{supp} \hat{p} = A$의 모든 원소에 대하여 성립한다. 용량에 닿는 $p$는 이렇게 모두 $\hat{p}$이다. 잡음 없는 채널에서는 $a \ne a'$이고 $W(a, b) > 0$이면 $b = a$이고 $W(a', b) = 0$이다.

**(5)의 증명.** $\mu \in \operatorname{PM}(C)$이면 정보량의 (6)에 의해 $\operatorname{I}(\mu; V) = \operatorname{I}(p_f; W) \le \operatorname{Cap}(W)$이다. 그래서 $\operatorname{Cap}(V) \le \operatorname{Cap}(W)$이다. $f$가 전사라 하고 $p$를 채널 $W$의 용량에 닿는 입력 분포라 하자. $a \in A$마다 $k_a$를 $f(c) = a$인 $c \in C$의 개수라 하면 $k_a \ge 1$이다. $\mu(c) = p(f(c))/k_{f(c)}$로 두면 $\mu$의 값은 $0$ 이상이고, $f(c) = a$인 $c$ 전체에 걸친 합은 합의 (4)의 (iv)에 의해 $k_a \cdot p(a)/k_a = p(a)$이다. 합의 (6)에 의해 $\mu$의 합은 $1$이고 $p_f = p$이다. 따라서 정보량의 (6)에 의해 $\operatorname{Cap}(V) \ge \operatorname{I}(\mu; V) = \operatorname{I}(p; W) = \operatorname{Cap}(W)$이다.

**(6)의 증명.** $V_1(a', b) = W(\varphi(a'), b)$라 하자. $\varphi$는 전사이므로 (5)에 의해 $\operatorname{Cap}(V_1) = \operatorname{Cap}(W)$이다. $V(a', b') = V_1(a', \psi(b'))$이므로 정보량의 (7)에 의해 $A'$ 위의 모든 입력 분포에서 채널 $V$와 채널 $V_1$의 상호정보량이 같고, 최댓값도 같다.
:::

## 예시와 반례

:::example[두 글자를 가려낼 수 없는 채널]
$A = \{1, 2, 3\}$, $B = \{1, 2\}$이고 행이 차례로 $(1, 0)$, $(1, 0)$, $(0, 1)$인 채널을 봅시다. 글자 $1$과 $2$는 받는 쪽에서 구별되지 않습니다. 이 채널은 $f(1) = f(2) = 1$, $f(3) = 2$로 정한 전사 $f : A \to \{1, 2\}$를 $\{1, 2\}$의 잡음 없는 채널에 넣은 것입니다. 그래서 (5)와 (4)에 의해 용량은 $\ln 2$입니다. 입력 글자는 셋이지만 쓸모는 두 글자만큼입니다.
:::

:::example[아무것도 전하지 못하는 채널]
오류가 $1/2$인 이진 대칭 채널은 두 행이 모두 $(1/2, 1/2)$이므로 (3)에 의해 용량이 $0$입니다. 지움 확률이 $1$인 지움 채널에서도 모든 행이 지움 기호 $*$에 몰린 같은 분포이므로 용량이 $0$입니다. 두 채널에서는 무엇을 보내도 받는 글자의 분포가 달라지지 않습니다.
:::

:::counterexample[용량에 닿는 입력 분포가 하나가 아닌 경우]
첫째 예의 채널에서 $\operatorname{I}(p; W) = \operatorname{H}(pW)$이고 $pW = (p(1) + p(2),\, p(3))$입니다. 따라서 $p(3) = 1/2$이기만 하면 $p(1)$과 $p(2)$를 어떻게 나누어도 용량에 닿습니다. $(1/2, 0, 1/2)$과 $(1/4, 1/4, 1/2)$이 모두 그런 분포입니다. 균등 분포는 그렇지 않습니다. 균등 분포의 출력 분포는 $(2/3, 1/3)$이고 상호정보량은 약 $0.6365$로 $\ln 2 \approx 0.6931$보다 작습니다.
:::

:::counterexample[출력 알파벳을 키워도 용량이 늘지 않는 경우]
위 채널의 출력 알파벳에 결코 도착하지 않는 글자 $3$을 더해 모든 $a$에서 $W(a, 3) = 0$으로 두어도 상호정보량은 그대로입니다. 그래서 용량도 $\ln 2$ 그대로이고, (2)의 위 끝 $\ln |B|$만 $\ln 3$으로 커집니다. (2)의 두 부등식은 어림일 뿐이며 등호가 성립한다는 보장이 없습니다.
:::

## 확인 질문

:::check[오류가 $1$인 이진 대칭 채널의 용량은 얼마인가?]
$\ln 2$입니다. $b$마다 $W(a, b) > 0$인 $a$가 하나뿐이므로 (4)를 쓸 수 있습니다. 늘 뒤집혀 도착하므로 받는 쪽은 다시 뒤집어 읽으면 됩니다.
:::

:::check[상한으로 정의하지 않고 최댓값으로 정의해도 되는 까닭은 무엇인가?]
(1)이 최댓값에 닿는 입력 분포가 있다는 것을 보장하기 때문입니다. 유계인 집합이라는 것만으로는 상한이 있을 뿐 그 값에 닿는 원소가 있는지 알 수 없습니다. 여기서는 $\operatorname{Mix}_s$의 콤팩트성과 상호정보량의 연속을 함께 썼습니다.
:::

:::check[입력 글자 하나를 쓰지 않기로 하면 용량은 어떻게 되는가?]
커지지 않습니다. $C$를 남은 글자의 집합, $f$를 $C$의 원소를 그대로 보내는 함수로 두고 (5)를 쓰면 됩니다($C$는 공집합이 아니어야 합니다). 첫째 예에서 글자 $2$를 버리면 용량은 그대로이고, 글자 $3$을 버리면 $0$이 됩니다.
:::
