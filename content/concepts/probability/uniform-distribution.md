---
title: 균등 분포
title_en: Uniform Distribution
aliases: [균등 확률공간, 같은 가능성, uniform probability space, equally likely outcomes]
kind: definition
field: probability
msc: ["60A05"]
level: undergrad
summary: 원소가 n 개인 유한집합 위에서 모든 결과에 1/n 을 주는 확률 질량 함수를 균등 분포라 하고, 그때 사건의 확률이 사건의 원소의 개수를 표본공간의 원소의 개수로 나눈 값이라는 것, 유한 표본공간 위의 확률 질량 함수가 균등 분포인 것은 값이 모두 같을 때라는 것, 무한 표본공간 위에는 값이 모두 같은 확률 질량 함수가 없다는 것을 증명한다.
requires: [set, subset, finite-set, number-of-elements-is-unique, subset-of-finite-set, countably-infinite-set, natural-numbers-are-infinite, real-number-arithmetic, sum-over-a-finite-set, sum-of-nonnegative-terms-over-a-set, discrete-probability-space, properties-of-probability, operations-on-countable-sets]
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 1.2절 Discrete Probability Distributions, 소절 Uniform Distribution 의 Definition 1.3 (p.25)과 그 뒤 문단 (p.26), 소절 Infinite Sample Spaces (p.29), Definition 1.3 뒤 문단 (p.27), 1.2절 연습문제 20 (p.37), 28 (p.39); 5.1절 Important Distributions, 소절 Discrete Uniform Distribution (p.183), 5.1절 연습문제 3 (p.197)
    checked: original
    note: "출처의 Definition 1.3(p.25)은 원소가 n 개인 표본공간 위의 균등 분포를 m(ω) = 1/n 으로 정의한다. 이 항목의 정의와 같다. (2)의 P(E) = |E|/|Ω| 은 출처가 이 정의 뒤의 예(Example 1.11 의 1/36 등)에서 쓰는 셈이다. (4)는 출처가 p.29 에서 'One thing we cannot do on a countably infinite sample space … is to define a uniform distribution function as in Definition 1.3' 이라고 적고 연습문제 20(p.37)으로 그 까닭을 묻는 것이고, 연습문제의 힌트(모든 ω 에서 m(ω) = a)와 같은 길로 증명한다. 5.1절(p.183)은 확률변수의 '이산 균등 분포'를 다루고 가산 무한 집합 위에 균등 분포가 없다고 다시 적으며 5.1절 연습문제 3(p.197)을 가리킨다. 그 연습문제는 가산 개의 값을 갖는 확률변수가 균등 분포를 가질 수 없음을 보이라고 한다. 이 항목의 '균등 분포'는 표본공간 위의 확률 질량 함수에 붙인 이름이다. 반례 '같은 실험의 다른 표본공간에 균등 분포를 주면 확률이 달라질 수 있다'는 출처 p.26 의 두 번 던진 동전의 표본공간 {0, 1, 2} 위에 균등 분포를 준 예와 같은 발상이고, 출처의 Example 1.10(p.24)은 세 번 던진 동전의 여덟 결과에 1/8 씩을 준다. 그 반례의 마지막 문장(어느 쪽이 실험에 맞는지는 수학이 정하지 않는다)은 출처 p.27 의 'the decision as to which distribution function to select to describe an experiment is not a part of the basic mathematical theory of probability' 와 같은 내용이다. 예시 '1부터 10까지 적힌 카드에서 3의 배수'는 출처 1.2절 연습문제 28 의 (b)(p.39)가 쓰는 P₃(N)(1 과 N 사이에서 고른 정수가 3 의 배수일 확률)에서 N = 10 인 경우와 같은 대상이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(가산 가법성이 출처에 명제로 없다는 메모를 원문 대조). 자기 검토에서 틀린 출처 메모 3건과 범위가 넓던 일반 문장 4건을 고쳤다."
added: 2026-12-02
---

:::statement
유한집합, 원소의 개수 $|A|$는 [[finite-set]], [[number-of-elements-is-unique]]의 것이고, 이산 확률공간, 확률 질량 함수, 확률 $P$는 [[discrete-probability-space|이산 확률공간]]의 것이다. 원소의 개수는 실수로 본다.

**균등 분포.** $\Omega$를 원소가 $n$개인 유한집합($n \ge 1$)이라 하자. 모든 $\omega \in \Omega$에서 $m(\omega) = 1/n$인 함수 $m : \Omega \to \mathbb{R}$를 $\Omega$ 위의 **균등 분포**(uniform distribution)라 한다. 아래 (1)에 의해 $(\Omega, m)$은 이산 확률공간이고, 이것을 $\Omega$ 위의 **균등 확률공간**(uniform probability space)이라 한다.

다음이 성립한다.

1. (확률 질량 함수) $\Omega$가 원소가 $n$개인 유한집합($n \ge 1$)이면 $\Omega$ 위의 균등 분포 $m$은 확률 질량 함수이다. 곧 $(\Omega, m)$은 이산 확률공간이다.
2. (원소의 개수의 비) $(\Omega, m)$이 균등 확률공간이면 모든 사건 $E$는 유한집합이고
   $$
   P(E) = \frac{|E|}{|\Omega|}
   $$
   이다. 따라서 사건 $E$, $F$에서 $P(E) = P(F)$인 것은 정확히 $|E| = |F|$일 때이다.
3. (값이 모두 같은 확률 질량 함수) $(\Omega, m)$이 이산 확률공간이고 $\Omega$가 유한집합이면, $m$이 $\Omega$ 위의 균등 분포인 것은 정확히 모든 $\omega, \omega' \in \Omega$에서 $m(\omega) = m(\omega')$일 때이다.
4. (무한 표본공간) $\Omega$가 무한집합이면, 모든 $\omega, \omega' \in \Omega$에서 $m(\omega) = m(\omega')$인 함수 $m : \Omega \to \mathbb{R}$로서 $(\Omega, m)$이 이산 확률공간인 것은 없다. 특히 가산 무한 집합 위에는 균등 분포가 없다.
:::

:::english
Finite sets and the number of elements $|A|$ are as in the entries on finite sets and the number of elements; discrete probability spaces, probability mass functions, and the probability $P$ are as in the entry on discrete probability spaces. Numbers of elements are regarded as real numbers.

**Uniform distribution.** Let $\Omega$ be a finite set with $n$ elements ($n \ge 1$). The function $m : \Omega \to \mathbb{R}$ with $m(\omega) = 1/n$ for all $\omega \in \Omega$ is called the **uniform distribution** on $\Omega$. By (1) below, $(\Omega, m)$ is a discrete probability space, called the **uniform probability space** on $\Omega$.

The following hold.

1. (Mass function) If $\Omega$ is a finite set with $n$ elements ($n \ge 1$), the uniform distribution $m$ on $\Omega$ is a probability mass function; that is, $(\Omega, m)$ is a discrete probability space.
2. (Ratio of numbers of elements) If $(\Omega, m)$ is a uniform probability space, every event $E$ is finite and
   $$
   P(E) = \frac{|E|}{|\Omega|}.
   $$
   Hence for events $E$, $F$, $P(E) = P(F)$ exactly when $|E| = |F|$.
3. (Mass functions with all values equal) If $(\Omega, m)$ is a discrete probability space and $\Omega$ is finite, then $m$ is the uniform distribution on $\Omega$ exactly when $m(\omega) = m(\omega')$ for all $\omega, \omega' \in \Omega$.
4. (Infinite sample spaces) If $\Omega$ is infinite, there is no function $m : \Omega \to \mathbb{R}$ with $m(\omega) = m(\omega')$ for all $\omega, \omega' \in \Omega$ such that $(\Omega, m)$ is a discrete probability space. In particular, there is no uniform distribution on a countably infinite set.
:::

## 직관

결과들 사이에 어느 것이 더 잘 나온다고 볼 까닭이 없으면, 모든 결과에 같은 질량을 줍니다. 질량의 합이 $1$이어야 하므로 결과가 $n$개이면 하나에 $1/n$씩입니다. 그러면 사건의 확률은 "그 사건에 든 결과의 개수 ÷ 전체 결과의 개수"가 되어, 확률을 구하는 일이 원소를 세는 일이 됩니다((2)).

제비뽑기에 견줄 수 있습니다. 상자에 같은 모양의 제비가 $n$장 들어 있으면 어느 제비든 뽑힐 가능성이 같고, 당첨 제비가 $k$장이면 당첨될 확률은 $k/n$입니다. 이 비유에서 제비가 결과, 상자 안의 제비 전체가 표본공간, 당첨 제비들이 사건입니다. "같은 모양"이라는 것이 모든 결과에 같은 질량을 준다는 가정에 해당하고, 제비 모양이 다르면 이 셈은 맞지 않습니다.

제비가 끝없이 많으면 이렇게 할 수 없습니다. 모두에게 같은 양수를 주면 합이 $\infty$가 되고, $0$을 주면 합이 $0$이 되어 어느 쪽도 $1$이 아닙니다((4)). 그래서 "자연수 하나를 같은 가능성으로 고른다"는 실험은 이산 확률공간으로 나타낼 수 없습니다.

## 성질의 증명

:::proof
[[sum-over-a-finite-set]]의 번호를 "유한 합의 (4)"처럼, [[discrete-probability-space]]의 번호를 "확률공간의 (3)"처럼 쓴다.

**1의 증명.** $\Omega$는 유한집합이므로 [[countably-infinite-set|가산]]이다. $m$의 값 $1/n$은 $0$보다 크다. 유한 합의 (4)의 (iv)에 의해 $\sum_{\omega \in \Omega} m(\omega) = |\Omega| \cdot (1/n) = n \cdot (1/n) = 1$이므로 확률공간의 (3)의 둘째 문장에 의해 $(\Omega, m)$은 이산 확률공간이다.

**2의 증명.** [[subset-of-finite-set]]의 1에 의해 $E$는 유한집합이다. 확률공간의 (3)과 유한 합의 (4)의 (iv)에 의해 $P(E) = \sum_{\omega \in E} (1/n) = |E| \cdot (1/n) = |E| / |\Omega|$이다. 둘째 문장: $P(E) = P(F)$이면 양변에 $|\Omega|$를 곱해 $|E| = |F|$이고, 거꾸로도 같다.

**3의 증명.** $m$이 균등 분포이면 값이 모두 $1/n$이다. 거꾸로 모든 값이 같은 실수 $c$라 하자. 확률공간의 (1)에 의해 $\Omega$는 공집합이 아니므로 $n = |\Omega| \ge 1$이고, 확률공간의 (3)과 유한 합의 (4)의 (iv)에 의해 $1 = \sum_{\omega \in \Omega} m(\omega) = nc$이므로 $c = 1/n$이다.

**4의 증명.** 그런 $m$이 있다고 하고 그 공통의 값을 $c$라 하자. 확률공간의 정의에 의해 $0 \le c$이다. [[sum-of-nonnegative-terms-over-a-set]]의 (11)에 의해 $\Omega$가 무한집합이므로 $c = 0$이면 $\sum_{\omega \in \Omega} m(\omega) = 0$이고 $0 < c$이면 $\infty$이다. 어느 쪽도 $1$이 아니므로 모순이다. 가산 무한 집합은 [[natural-numbers-are-infinite|자연수의 집합에 관한 정리]]의 3에 의해 무한집합이고, 균등 분포는 유한집합 위에서만 정의되므로 마지막 문장이 나온다.
:::

## 예시와 반례

:::example[1부터 10까지 적힌 카드에서 3의 배수]
$\Omega = \{1, \dots, 10\}$ 위의 균등 확률공간에서 사건 $E = \{3, 6, 9\}$의 확률은 (2)에 의해 $3/10$입니다. 여사건 "3의 배수가 아니다"의 확률은 [[properties-of-probability|확률의 기본 성질]]의 (2)에 의해 $1 - 3/10 = 7/10$이고, (2)로 직접 세어도 원소가 $7$개이므로 $7/10$입니다.
:::

:::counterexample[같은 실험의 다른 표본공간에 균등 분포를 주면 확률이 달라질 수 있다]
동전을 세 번 던지는 실험을, 던질 때마다 앞면을 $1$, 뒷면을 $0$으로 적은 열로 나타내면 표본공간은 $\{1, 2, 3\}$에서 $\{0, 1\}$로의 함수 전체 $\Omega$이고 원소는 $8$개입니다([[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (4)의 (i)에 의해 길이 $0$에서 원소가 $1$개이고, 그 (ii)의 전단사와 [[sum-over-a-finite-set|유한집합 위의 합]]의 (7)에 의해 길이가 하나 늘 때마다 원소의 개수가 $2$배가 되므로 $1 \cdot 2 \cdot 2 \cdot 2 = 8$). 그 위의 균등 확률공간에서 "세 번 다 앞면"은 원소가 하나인 사건이므로 확률이 $1/8$입니다. 같은 실험을 앞면의 개수만 적어 $\bar\Omega = \{0, 1, 2, 3\}$으로 나타내고 그 위에 균등 분포를 주면 "세 번 다 앞면", 곧 사건 $\{3\}$의 확률은 $1/4$입니다. 두 확률공간은 둘 다 수학적으로 옳은 이산 확률공간이지만 같은 일에 다른 확률을 줍니다. 어느 쪽이 실험에 맞는지는 수학이 정하지 않고, 결과마다 같은 가능성을 주는 것이 어느 표본공간에서 알맞은지를 따로 판단해야 합니다.
:::

## 확인 질문

:::check[균등 확률공간에서 $P(E) = 1$이면 $E = \Omega$인가?]
그렇습니다. (2)에 의해 $|E| = |\Omega|$이고, $E \subseteq \Omega$이므로 [[subset-of-finite-set]]의 2에 의해 $E = \Omega$입니다. 균등 분포는 모든 결과에 양수를 주므로 확률이 $0$인 결과가 없기 때문이고, 일반 이산 확률공간에서는 그렇지 않을 수 있습니다.
:::

:::check[원소가 하나인 집합 $\{a\}$ 위의 균등 분포는 무엇인가?]
$m(a) = 1/1 = 1$입니다. 사건은 $\emptyset$과 $\{a\}$ 둘뿐이고 확률은 각각 $0$과 $1$입니다. 확률공간의 결과가 하나뿐이어서 늘 그 결과가 나옵니다.
:::
