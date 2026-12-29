---
title: 정수적 확대의 크룰 차원
title_en: Krull Dimension of an Integral Extension
aliases: [정수적 확대와 차원, dimension of integral extensions, finite extensions preserve dimension]
kind: theorem
field: ring-theory
msc: ["13B21", "13C15"]
level: undergrad
summary: 정수적 확대에서 위의 환의 소 아이디얼의 사슬은 아래로 내려도 길이가 그대로이다. 위의 환이 극대 조건을 가지면 아래의 사슬도 위로 올릴 수 있어서 두 환의 크룰 차원이 같다.
requires: [ring, maximal-condition-on-submodules, integral-element-over-a-ring, lying-over-and-going-up, incomparability-in-integral-extensions, krull-dimension]
proof: full
sources:
  - ref: stacks-project-algebra
    loc: "절 Homomorphisms and dimension, Lemma 00OJ, algebra.tex:27365–27376; Lemma 00OK, algebra.tex:27378–27390"
    checked: original
    note: "Lemma 00OJ 는 dim R ≥ dim S 이고 Lemma 00OK 는 R ⊂ S 일 때 두 차원이 같다는 것이다. 출처는 S 에 유한성 조건을 두지 않는다. 이 항목의 (2)는 사슬을 올릴 때 누워 있기와 올라가기를 쓰므로 그 항목의 가정대로 위의 환이 극대 조건을 갖는다고 둔다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인(독립 검토 없음). 두 단원을 끝까지 읽고, 이 항목들에서 새로 쓴 증명과 끝의 경우(부정원 0 개·1 개, 체, 단위 아이디얼)를 다시 따졌다. 출처의 줄 번호를 원문에서 맞췄다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$B$가 $R$의 [[integral-element-over-a-ring|정수적 확대]]라 하자. 여기서 $R$과 $B$는 단위원을 갖는 [[ring|가환환]]이다. 소 아이디얼의 사슬과 크룰 차원은 [[krull-dimension|소 아이디얼의 사슬과 크룰 차원]]의 것이다. 다음이 성립한다.

1. (사슬 내리기) $Q_0, \dots, Q_n$이 $B$의 소 아이디얼의 사슬이면 $Q_0 \cap R, \dots, Q_n \cap R$은 $R$의 소 아이디얼의 사슬이다. 따라서 $R$의 크룰 차원이 유한하고 $B$에 소 아이디얼이 있으면 $\operatorname{kdim} B \le \operatorname{kdim} R$이다. 이 번호에서는 $R$이나 $B$가 극대 조건을 갖는다고 가정하지 않는다.
2. (같은 차원) $B$가 [[maximal-condition-on-submodules|극대 조건]]을 갖는다고 하자. $P_0, \dots, P_n$이 $R$의 소 아이디얼의 사슬이면, 모든 $i$에서 $Q_i \cap R = P_i$인 $B$의 소 아이디얼의 사슬 $Q_0, \dots, Q_n$이 있다. 따라서 $R$의 크룰 차원이 유한한 것은 정확히 $B$의 크룰 차원이 유한할 때이고, 이때 $\operatorname{kdim} B = \operatorname{kdim} R$이다.
3. (유한 확대) $R$이 극대 조건을 갖고 $B$가 $R$의 유한 확대이면 (2)의 결론이 성립한다.
:::

:::english
Let $B$ be an integral extension of $R$, where $R$ and $B$ are commutative rings with identity. Chains of prime ideals and the Krull dimension are as in chains of prime ideals and Krull dimension. The following hold.

1. (Moving chains down) If $Q_0, \dots, Q_n$ is a chain of prime ideals of $B$, then $Q_0 \cap R, \dots, Q_n \cap R$ is a chain of prime ideals of $R$. Hence, if the Krull dimension of $R$ is finite and $B$ has a prime ideal, then $\operatorname{kdim} B \le \operatorname{kdim} R$. In this item we do not assume that $R$ or $B$ has the maximal condition.
2. (Equal dimension) Let $B$ have the maximal condition. If $P_0, \dots, P_n$ is a chain of prime ideals of $R$, then there is a chain $Q_0, \dots, Q_n$ of prime ideals of $B$ with $Q_i \cap R = P_i$ for all $i$. Hence the Krull dimension of $R$ is finite exactly when the Krull dimension of $B$ is finite, and then $\operatorname{kdim} B = \operatorname{kdim} R$.
3. (Finite extensions) If $R$ has the maximal condition and $B$ is a finite extension of $R$, then the conclusion of (2) holds.
:::

## 직관

정수적 확대는 아래 환의 각 점 위에 점을 몇 개씩 얹은 것과 같습니다. 곡선을 직선 위에 여러 겹으로 덮어도 곡선은 곡선이고, 겹 수가 늘었다고 면이 되지는 않습니다. 이 정리는 그 느낌을 소 아이디얼의 사슬로 옮긴 것입니다.

줄의 길이가 같다는 것을 보이려면 줄을 두 방향으로 옮겨야 합니다. 위에서 아래로 옮길 때의 걱정은 서로 다른 둘이 아래에서 같아지는 것인데, [[incomparability-in-integral-extensions|비교 불가능성]]이 그런 일이 없다고 말합니다. 아래에서 위로 옮길 때의 걱정은 위에 얹을 것이 없거나 줄이 이어지지 않는 것인데, [[lying-over-and-going-up|누워 있기와 올라가기]]가 그것을 막아 줍니다.

## 증명

:::idea
내릴 때는 비교 불가능성을, 올릴 때는 올라가기를 쓴다.
:::

:::hint
$Q_i \cap R = P_i$이고 $P_{i-1} \ne P_i$이면 $Q_{i-1}$과 $Q_i$는 같을 수 있을까요?
:::

:::proof
**1.** 앞 문장은 [[incomparability-in-integral-extensions|비교 불가능성과 극대 아이디얼]]의 (2)이다. $\operatorname{kdim} R = n$이면 $R$에 길이 $n + 1$인 사슬이 없으므로 $B$에도 없다. $B$에 소 아이디얼이 있으므로 [[krull-dimension|크룰 차원]]의 (1)의 (i)에 의해 $B$의 크룰 차원은 유한하고 $n$ 이하이다.

**2.** [[lying-over-and-going-up|누워 있기와 올라가기]]의 (3)의 (ii)에 의해 모든 $i$에서 $Q_i \cap R = P_i$인 $B$의 소 아이디얼의 열 $Q_0 \subseteq \cdots \subseteq Q_n$이 있다. $Q_{i-1} = Q_i$이면 $P_{i-1} = Q_{i-1} \cap R = Q_i \cap R = P_i$가 되어 모순이므로 이 열은 사슬이다. 따라서 (1)과 함께, $0$ 이상인 정수 $n$마다 $R$에 길이 $n$인 사슬이 있는 것과 $B$에 길이 $n$인 사슬이 있는 것이 같다. 크룰 차원의 정의에 의해 결론이 나온다.

**3.** 유한 확대는 [[integral-element-over-a-ring|환 위에서 정수적인 원소]]의 (3)의 (i)에 의해 정수적 확대이고, $B$는 누워 있기와 올라가기의 (4)의 (i)에 의해 극대 조건을 갖는다.
:::

## 예시와 반례

:::example[정수의 환을 넓힌 환]
$\mathbb{Z}[\sqrt{-5}]$는 $1$과 $\sqrt{-5}$로 생성되는 $\mathbb{Z}$의 유한 확대입니다. $\operatorname{kdim} \mathbb{Z} = 1$이므로 (3)에 의해 $\operatorname{kdim} \mathbb{Z}[\sqrt{-5}] = 1$입니다. 이 환은 주 아이디얼 정역이 아니지만, $\{0\}$이 아닌 소 아이디얼은 여전히 모두 극대 아이디얼입니다.
:::

:::example[뾰족한 곡선의 환]
$k$가 체일 때 $k[T]$는 $k[T^2, T^3]$ 위에서 $1$과 $T$로 생성되는 유한 확대입니다. $k[T^2, T^3]$은 $k[T^2]$ 위에서 $1$과 $T^3$으로 생성되므로 이것도 유한 확대입니다. $k[T^2]$은 한 변수 다항식환과 동형이므로 세 환의 크룰 차원은 모두 $1$입니다.
:::

:::counterexample[정수적 확대가 아닐 때 1]
$\mathbb{Z} \subseteq \mathbb{Q}$에서는 $\operatorname{kdim} \mathbb{Z} = 1$이고 $\operatorname{kdim} \mathbb{Q} = 0$입니다. $\mathbb{Q}$는 $\mathbb{Z}$의 정수적 확대가 아니고, $p\mathbb{Z}$ 위에는 $\mathbb{Q}$의 소 아이디얼이 없습니다.
:::

:::counterexample[정수적 확대가 아닐 때 2]
$F$가 체일 때 $F \subseteq F[X]$에서는 위의 환의 크룰 차원이 더 큽니다. $\{0\}$과 $(X)$는 모두 $F$의 $\{0\}$ 위에 있으므로 내리면 하나가 됩니다. $X$는 $F$ 위에서 정수적이 아닙니다.
:::

## 확인 질문

:::check[체의 정수적 확대이고 극대 조건을 갖는 환의 크룰 차원은 얼마인가?]
$0$입니다. (2)에서 $R$이 체이면 $\operatorname{kdim} R = 0$이기 때문입니다. 그런 환의 소 아이디얼은 모두 극대 아이디얼입니다. 예를 들어 $F[X]/(X^2)$이나 $\mathbb{Q}[X]/(X^2 - 1)$이 그렇습니다.
:::

:::check[(2)의 Q_0, …, Q_n 은 하나로 정해지는가?]
아닐 수 있습니다. $\mathbb{Z} \subseteq \mathbb{Z}[i]$에서 $5\mathbb{Z}$ 위에는 $2 + i$가 생성한 것과 $2 - i$가 생성한 것 둘이 있으므로, 사슬 $\{0\} \subseteq 5\mathbb{Z}$를 올리는 방법은 두 가지입니다. 길이는 어느 쪽이나 $1$입니다.
:::
