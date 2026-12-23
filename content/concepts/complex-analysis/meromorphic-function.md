---
title: 유리형 함수
title_en: Meromorphic Function
aliases: [유리형함수, 정함수의 몫, 유리형 함수의 영점과 극, meromorphic function]
kind: definition
field: complex-analysis
msc: ["30D30"]
level: undergrad
summary: "열린집합에서 집적점을 갖지 않는 점들을 빼고 정칙이며 뺀 점이 모두 극인 함수를 유리형 함수라 한다. 합과 곱과 역수를 정하고, 평면 위의 유리형 함수가 정확히 정함수의 몫이라는 것과 영점과 극을 미리 정할 수 있다는 것을 보인다."
requires: [isolated-singularity, pole-and-its-order, zeros-of-holomorphic-functions, identity-theorem, zero-derivative-on-a-region, connected-space, weierstrass-product-theorem, weierstrass-factorization-theorem, complex-derivative, complex-derivative-rules, limit-of-complex-function, complex-plane-as-metric-space, open-set-in-metric-space, complex-number, complex-field, complex-exponential-function, derivative-of-complex-exponential, addition-law-of-complex-exponential, complex-exponential-is-onto, singularity-examples, extended-gamma-function, gamma-limit-product, zeros-of-reciprocal-gamma, zeta-continuation]
sources:
  - ref: lebl-guide-complex-analysis
    loc: "5.2.4 소절, Definition 5.2.8, p.130; 5.2.2 소절, p.128; 2.4.4 소절, p.50"
    checked: original
    note: "정의의 근거이다. 출처는 U 의 부분집합 S 가 U 에서 닫혀 있고 이산이라 하고, 각주에서 S 가 U 의 경계로 모이는 것은 허락한다고 적는다. 이 항목은 같은 조건을 'G 안에 집적점을 갖지 않는다'로 쓴다. 출처는 그 뒤로 극에서의 값을 ∞ 로 정하고 유리형 함수를 리만 구면 ℂ∞ 로 가는 함수로 쓴다. 이 항목은 극에서 값을 주지 않는다. p.128 은 e^{1/z} 을 진성 특이점의 예로 들고(반례 '진성 특이점이 있는 함수 exp(1/z)'), p.50 은 sin(π/z) 의 영점 1/n 이 정의역 밖의 0 에 모이는 것을 적는다. 반례 '극이 0으로 모이는 함수'는 같은 일이 1/(exp(1/z) - 1) 의 극에서 일어나는 경우이다."
  - ref: lebl-guide-complex-analysis
    loc: "8.2.3 소절, Corollary 8.2.8 과 그 증명, Remark 8.2.9, p.207; 8.2.1 소절, Exercise 8.2.4, p.202"
    checked: original
    note: "(6)은 출처 Corollary 8.2.8 을 U = ℂ 인 경우로 좁힌 것이고 증명의 길도 같다. 출처는 아무 열린집합에서의 곱 정리(Theorem 8.2.7)로 일반 열린집합에서 진술한다. (7)의 앞 문장은 출처 Exercise 8.2.4 이다. 출처는 p.207 에서 영역 위의 유리형 함수 전체가 정칙함수의 환의 분수체라고 적고, Remark 8.2.9 에서 연결이 아니면 정칙함수의 환이 정역이 아니라고 적는다. 이 항목은 환이나 체의 말로 진술하지 않는다."
  - ref: isabelle-hol-complex-analysis
    loc: "Meromorphic.thy: definition meromorphic_on, 384–386행과 그 앞의 설명 367–383행; lemma meromorphic_on_add, 906행; meromorphic_on_mult, 925행; meromorphic_on_inverse, 953행. Weierstrass_Factorization.thy: theorem weierstrass_factorization_meromorphic, 1324–1665행; weierstrass_factorization_meromorphic_UNIV, 1670–1689행"
    checked: original
    note: "점마다 로랑 전개가 있다는 것으로 유리형을 정의하고, 열린집합에서는 집적점이 없는 비본질적 특이점들을 빼고 정칙이라는 보통의 정의와 같다고 설명한다. 1670행의 정리는 평면 위의 유리형 함수를 영점이 없는 정함수와 두 정함수의 몫의 곱으로 쓰고, 두 정함수의 영점이 각각 g 의 영점과 극이며 위수가 맞는다고 진술한다. (6), (7)과 견줄 수 있다. 1324행의 정리는 연결인 열린집합 A 위의 꼴이고, 영점과 극이 A 의 경계에 집적점을 갖지 않는다고 가정한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
복소수와 $i$는 [[complex-number]], 체 $\mathbb{C}$의 연산은 [[complex-field]], 열린 공 $B(a, r)$는 [[complex-plane-as-metric-space|복소평면의 거리]], 열린집합은 [[open-set-in-metric-space]]의 $(\mathbb{C}, d)$에서의 것, $\mathbb{C}$의 부분집합의 집적점은 [[limit-of-complex-function|복소함수의 극한]]의 것이다. 정칙함수와 정함수는 [[complex-derivative|복소 미분]], 영역은 [[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]], 영점, 영점의 분류의 (나), 영점의 중복도는 [[zeros-of-holomorphic-functions|정칙함수의 영점]], 고립 특이점과 제거가능 특이점은 [[isolated-singularity|고립 특이점]], 극의 위수는 [[pole-and-its-order|극과 극의 위수]]의 것이다. $\exp$는 [[complex-exponential-function|복소 지수함수]]이다.

아래에서 $G$는 $(\mathbb{C}, d)$의 열린집합이다. $T \subseteq G$가 **$G$ 안에 집적점을 갖지 않는다**는 것은 정확히 $G$의 어느 점도 $T$의 집적점이 아닐 때이다. $G$에 속하지 않는 점은 $T$의 집적점이어도 된다. $G = \mathbb{C}$이면 [[weierstrass-product-theorem|바이어슈트라스 곱 정리]]의 "집적점을 갖지 않는다"와 같은 말이다.

**유리형 함수.** $S \subseteq G$가 $G$ 안에 집적점을 갖지 않고 $f : G - S \to \mathbb{C}$가 정칙함수이며 $S$의 모든 점이 $f$의 극일 때, $f$를 $G$ 위의 **유리형 함수**(meromorphic function on $G$)라 하고 $S$를 $f$의 **극의 집합**이라 한다. 아래 (1)에 의해 $G - S$는 열린집합이고 $S$의 점은 $f$의 고립 특이점이므로 이 말에 뜻이 있다. $S$는 $f$의 정의역을 $G$에서 뺀 집합이므로 $f$와 $G$로 정해진다. $S = \emptyset$이면 $G$ 위의 정칙함수이다. 극에서는 함수의 값을 정하지 않는다.

$G$ 위의 유리형 함수 $f$가 **영함수가 아니다**는 것은 $f$의 정의역에 $f(w) \ne 0$인 점 $w$가 있다는 뜻이다. $f$의 영점과 그 중복도는 정칙함수 $f : G - S \to \mathbb{C}$의 것이다.

다음이 성립한다.

1. (점을 뺀 열린집합) $T$, $T' \subseteq G$가 $G$ 안에 집적점을 갖지 않으면 $T \cup T'$과 $T$의 모든 부분집합도 그렇다. $G - T$는 열린집합이고, $a \in T$이면 $G_a = G - (T - \{a\})$는 $a$를 원소로 갖는 열린집합이며 $G_a - \{a\} = G - T$이다. 따라서 $T$의 모든 점은 정칙함수 $G - T \to \mathbb{C}$의 고립 특이점이다.
2. (하나로 정해짐) $f_1$, $f_2$가 $G$ 위의 유리형 함수이고 그 극의 집합이 $S_1$, $S_2$라 하자. $G$ 안에 집적점을 갖지 않는 $T \subseteq G$가 있어 $G - (S_1 \cup S_2 \cup T)$의 모든 점에서 $f_1 = f_2$이면, $S_1 = S_2$이고 $f_1 = f_2$이다.
3. (**극만 남기기**) $T \subseteq G$가 $G$ 안에 집적점을 갖지 않고 $f : G - T \to \mathbb{C}$가 정칙함수이며 $T$의 모든 점이 $f$의 제거가능 특이점이거나 극이라 하자. 그러면 $G - T$의 모든 점에서 $f$와 같은 값을 갖는 $G$ 위의 유리형 함수 $F$가 정확히 하나 있다. $F$의 극의 집합은 $f$의 극인 $T$의 점 전체이고, 각 극의 위수는 $f$에서와 같다. $F$를 **$f$가 정하는 유리형 함수**라 한다.
4. (정칙함수의 몫) $G$가 영역이고 $p$, $h : G \to \mathbb{C}$가 정칙함수이며 $h(w) \ne 0$인 $w \in G$가 있다고 하자. $h$의 영점의 집합 $T$는 $G$ 안에 집적점을 갖지 않고, $G - T$에서 정한 $p/h$는 (3)의 가정을 만족한다. $h$의 영점 $a$의 중복도를 $m$이라 하면, $a$가 $p/h$의 극인 것은 정확히 $p(a) \ne 0$이거나 $p$의 영점 $a$에 (나)가 성립하고 그 중복도 $n$이 $m$보다 작을 때이다. 이때 극의 위수는 $m - n$이다($p(a) \ne 0$이면 $n = 0$으로 둔다).
5. (**합, 곱, 역수**) $f_1$, $f_2$가 $G$ 위의 유리형 함수이고 그 극의 집합이 $S_1$, $S_2$라 하자.
   - (i) $G - (S_1 \cup S_2)$에서 정한 $f_1 + f_2$와 $f_1 f_2$는 (3)의 가정을 만족한다. 이것들이 정하는 유리형 함수를 **합** $f_1 + f_2$, **곱** $f_1 f_2$라 한다.
   - (ii) $G$가 영역이고 $f_1$이 영함수가 아니라 하자. $f_1$의 영점의 집합 $Z$는 $G$ 안에 집적점을 갖지 않고 모든 영점에서 (나)가 성립한다. $G - (S_1 \cup Z)$에서 정한 $1/f_1$은 (3)의 가정을 만족한다. 이것이 정하는 유리형 함수를 **역수** $1/f_1$이라 한다. $1/f_1$의 극의 집합은 $Z$이고 극 $a$의 위수는 $f_1$의 영점 $a$의 중복도이다. $1/f_1$의 영점의 집합은 $S_1$이고 영점 $a$의 중복도는 $f_1$의 극 $a$의 위수이다.
6. (**정함수의 몫**) $f$가 $\mathbb{C}$ 위의 유리형 함수이고 $S$가 그 극의 집합이면, $\mathbb{C} - S$의 모든 $z$에서
   $$
   f(z) = \frac{p(z)}{h(z)}
   $$
   인 정함수 $p$, $h$가 있다. 이때 $h$의 영점의 집합이 $S$이고 영점 $s$의 중복도가 $f$의 극 $s$의 위수이며 $p$와 $h$에 공통의 영점이 없도록 잡을 수 있다.
7. (**영점과 극을 정하기**) $Z$, $S \subseteq \mathbb{C}$가 집적점을 갖지 않고 $Z \cap S = \emptyset$이며 $\mu : Z \to \mathbb{N}$과 $\nu : S \to \mathbb{N}$이 함수라 하자. 영점의 집합이 $Z$, 극의 집합이 $S$이고 영점 $a$의 중복도가 $\mu(a)$, 극 $s$의 위수가 $\nu(s)$인 $\mathbb{C}$ 위의 유리형 함수가 있다. $f_1$이 그런 유리형 함수이면, 그런 유리형 함수는 정함수 $g$로 $z$에서의 값을 $\exp(g(z))\,f_1(z)$로 정한 것 전부이다.
:::

:::english
Complex numbers and $i$ are those of the entry on complex numbers, the operations of the field $\mathbb{C}$ those of the entry on the complex field, open balls $B(a, r)$ those of the entry on the metric of the complex plane, open sets those of $(\mathbb{C}, d)$ in the entry on open sets in metric spaces, and accumulation points of subsets of $\mathbb{C}$ those of the entry on limits of complex functions. Holomorphic and entire functions are those of the entry on the complex derivative, regions those of the entry on regions and functions with zero derivative, zeros, case (나) of the classification of zeros, and multiplicities of zeros those of the entry on zeros of holomorphic functions, isolated and removable singularities those of the entry on isolated singularities, and orders of poles those of the entry on poles and their orders. $\exp$ is the complex exponential function.

Below, $G$ is an open set of $(\mathbb{C}, d)$. We say that $T \subseteq G$ **has no accumulation point in $G$** exactly when no point of $G$ is an accumulation point of $T$. Points outside $G$ may be accumulation points of $T$. If $G = \mathbb{C}$, this is the same as "has no accumulation point" in the entry on the Weierstrass product theorem.

**Meromorphic function.** When $S \subseteq G$ has no accumulation point in $G$, $f : G - S \to \mathbb{C}$ is a holomorphic function, and every point of $S$ is a pole of $f$, we call $f$ a **meromorphic function on $G$** and call $S$ the **set of poles** of $f$. By (1) below, $G - S$ is an open set and the points of $S$ are isolated singularities of $f$, so this makes sense. $S$ is the complement in $G$ of the domain of $f$, so it is determined by $f$ and $G$. If $S = \emptyset$, then $f$ is a holomorphic function on $G$. We assign no value to the function at a pole.

We say that a meromorphic function $f$ on $G$ is **not the zero function** when the domain of $f$ contains a point $w$ with $f(w) \ne 0$. The zeros of $f$ and their multiplicities are those of the holomorphic function $f : G - S \to \mathbb{C}$.

The following hold.

1. (Open sets with points removed) If $T$, $T' \subseteq G$ have no accumulation point in $G$, then neither do $T \cup T'$ and the subsets of $T$. The set $G - T$ is open, and if $a \in T$, then $G_a = G - (T - \{a\})$ is an open set containing $a$ with $G_a - \{a\} = G - T$. Hence every point of $T$ is an isolated singularity of any holomorphic function $G - T \to \mathbb{C}$.
2. (Uniqueness) Let $f_1$, $f_2$ be meromorphic functions on $G$ with sets of poles $S_1$, $S_2$. If there is $T \subseteq G$ without accumulation point in $G$ such that $f_1 = f_2$ at all points of $G - (S_1 \cup S_2 \cup T)$, then $S_1 = S_2$ and $f_1 = f_2$.
3. (**Keeping only the poles**) Let $T \subseteq G$ have no accumulation point in $G$, let $f : G - T \to \mathbb{C}$ be a holomorphic function, and suppose that every point of $T$ is a removable singularity or a pole of $f$. Then there is exactly one meromorphic function $F$ on $G$ that has the same value as $f$ at every point of $G - T$. The set of poles of $F$ consists of the points of $T$ that are poles of $f$, and the order of each pole is the same as for $f$. We call $F$ the **meromorphic function determined by $f$**.
4. (Quotients of holomorphic functions) Let $G$ be a region, let $p$, $h : G \to \mathbb{C}$ be holomorphic functions, and suppose there is $w \in G$ with $h(w) \ne 0$. The set $T$ of zeros of $h$ has no accumulation point in $G$, and $p/h$, defined on $G - T$, satisfies the assumption of (3). If the zero $a$ of $h$ has multiplicity $m$, then $a$ is a pole of $p/h$ if and only if $p(a) \ne 0$, or case (나) holds at the zero $a$ of $p$ and its multiplicity $n$ is less than $m$. In that case the order of the pole is $m - n$, where we put $n = 0$ if $p(a) \ne 0$.
5. (**Sums, products, reciprocals**) Let $f_1$, $f_2$ be meromorphic functions on $G$ with sets of poles $S_1$, $S_2$.
   - (i) The functions $f_1 + f_2$ and $f_1 f_2$, defined on $G - (S_1 \cup S_2)$, satisfy the assumption of (3). The meromorphic functions they determine are called the **sum** $f_1 + f_2$ and the **product** $f_1 f_2$.
   - (ii) Let $G$ be a region and let $f_1$ be not the zero function. The set $Z$ of zeros of $f_1$ has no accumulation point in $G$, and case (나) holds at every zero. The function $1/f_1$, defined on $G - (S_1 \cup Z)$, satisfies the assumption of (3). The meromorphic function it determines is called the **reciprocal** $1/f_1$. The set of poles of $1/f_1$ is $Z$, and the order of the pole $a$ is the multiplicity of the zero $a$ of $f_1$. The set of zeros of $1/f_1$ is $S_1$, and the multiplicity of the zero $a$ is the order of the pole $a$ of $f_1$.
6. (**Quotients of entire functions**) If $f$ is a meromorphic function on $\mathbb{C}$ and $S$ is its set of poles, then there are entire functions $p$, $h$ with
   $$
   f(z) = \frac{p(z)}{h(z)}
   $$
   for all $z \in \mathbb{C} - S$. They can be chosen so that the set of zeros of $h$ is $S$, the multiplicity of the zero $s$ is the order of the pole $s$ of $f$, and $p$ and $h$ have no common zero.
7. (**Prescribing zeros and poles**) Let $Z$, $S \subseteq \mathbb{C}$ have no accumulation point, let $Z \cap S = \emptyset$, and let $\mu : Z \to \mathbb{N}$ and $\nu : S \to \mathbb{N}$ be functions. There is a meromorphic function on $\mathbb{C}$ whose set of zeros is $Z$, whose set of poles is $S$, for which the multiplicity of the zero $a$ is $\mu(a)$ and the order of the pole $s$ is $\nu(s)$. If $f_1$ is such a meromorphic function, then all such meromorphic functions are given by the values $\exp(g(z))\,f_1(z)$ with $g$ an entire function.
:::

## 직관

다항함수를 다항함수로 나누면 유리함수가 됩니다. 유리함수는 분모가 $0$인 몇 점을 빼고 정칙이고, 그 점들은 약분되어 없어지거나 극입니다. 유리형 함수는 이 모양을 넓힌 것입니다. 빼는 점이 무한히 많아도 되지만, 정의역 안에서 몰리지 않아야 하고 모두 극이어야 합니다. $1/\exp(z)$처럼 극이 없는 것도, 감마함수처럼 극이 무한히 많은 것도 유리형 함수입니다.

합과 곱을 정할 때 조금 조심할 것이 있습니다. 두 함수의 극을 모두 뺀 자리에서 더하면, 극이 서로 지워져 메울 수 있는 점이 생기기도 합니다. (3)은 그런 점을 모두 메우고 진짜 극만 남기는 절차입니다. 이 절차의 결과는 하나뿐이라는 것이 (2)이고, 그래서 식으로 적은 함수가 유리형 함수 하나를 정한다고 말할 수 있습니다.

평면 전체에서는 유리형 함수가 정확히 정함수의 몫입니다. $f$의 극마다 같은 중복도의 영점을 갖는 정함수 $h$를 곱 정리로 만들면, $fh$에서는 극이 모두 지워져 정함수가 남기 때문입니다. 다항함수와 유리함수의 관계가 정함수와 유리형 함수의 관계로 그대로 옮겨집니다.

## 증명

"특이점 (n)"은 [[isolated-singularity|고립 특이점]], "극 (n)"은 [[pole-and-its-order|극과 극의 위수]]의 번호입니다.

:::idea
모든 진술은 한 점 가까이의 일로 바뀐다. $G$ 안에 집적점을 갖지 않는 집합을 뺐으므로 한 점의 작은 원판에는 뺀 점이 많아야 그 점 하나이고, 거기서는 극과 영점을 $(z - a)$의 거듭제곱으로 셀 수 있다. (6)과 (7)에서는 곱 정리가 극을 지울 정함수를 준다.
:::

:::hint
(5)의 (ii)에서는 가까이에서 $f_1$이 $0$인 점 전체의 집합이 열린집합이고 여집합도 열린집합임을 보이세요.
:::

:::hint
(6)에서는 극을 영점으로 갖는 정함수를 $f$에 곱하세요.
:::

:::proof
**1의 증명.** $b \in G$라 하자. $b$는 $T$와 $T'$의 집적점이 아니므로 $B(b, r) \cap T \subseteq \{b\}$이고 $B(b, r) \cap T' \subseteq \{b\}$인 $r > 0$이 있다([[limit-of-complex-function|복소함수의 극한]]의 (1)의 (i)로 얻은 두 반지름 가운데 작은 것). 따라서 $b$는 $T \cup T'$의 집적점도, $T$의 부분집합의 집적점도 아니다. $b \in G - T$이면 $G$가 열린집합이므로 $r$을 더 작게 잡아 $B(b, r) \subseteq G$로 할 수 있고, 이때 $B(b, r) \subseteq G - T$이다. 따라서 $G - T$는 열린집합이다. $T - \{a\}$도 $G$ 안에 집적점을 갖지 않으므로 $G_a$도 열린집합이고, $G_a - \{a\} = G - T$이다.

**2의 증명.** $U = S_1 \cup S_2 \cup T$로 두자. (1)에 의해 $U$는 $G$ 안에 집적점을 갖지 않으므로, $a \in G$마다 $B(a, r) \subseteq G$이고 $B(a, r) \cap U \subseteq \{a\}$인 $r > 0$이 있다. $B(a, r) - \{a\}$에서 $f_1 = f_2$이다. $a \in S_1$이고 $a \notin S_2$라 하자. 그러면 $f_2$는 $B(a, r)$ 전체에서 정칙이므로 $a$는 제한 $f_2|_{B(a,r) - \{a\}}$의 제거가능 특이점이고(특이점 (4)의 (i)), 특이점 (5)에 의해 $f_1$의 제거가능 특이점이다. 이것은 $a$가 $f_1$의 극이라는 것과 모순이다. 따라서 $S_1 \subseteq S_2$이고 두 함수를 바꾸면 $S_1 = S_2$이다. $a \in G - S_1$이면 $f_1$과 $f_2$는 $B(a, r)$에서 연속이고 $B(a, r) - \{a\}$에서 같으므로 특이점 (3)의 (i)에 의해 $f_1(a) = f_2(a)$이다.

**3의 증명.** $S$를 $f$의 극인 $T$의 점 전체라 하자. $z \in G - T$에서 $F(z) = f(z)$, $a \in T - S$에서 $F(a)$를 $f$를 $a$에서 채운 함수의 $a$에서의 값으로 정하여 $F : G - S \to \mathbb{C}$를 얻는다. $G - T$는 열린집합이고 그 위에서 $F = f$이므로 $F$는 $G - T$의 점에서 미분가능하다. $a \in T - S$이면 (1)의 열린집합 $G_a$ 위에서 $F$는 $f$를 $a$에서 채운 정칙함수와 같으므로 $a$에서 미분가능하다. 따라서 $F$는 정칙함수이다. $S$는 (1)에 의해 $G$ 안에 집적점을 갖지 않는다. $a \in S$이면 $B(a, r) \subseteq G$이고 $B(a, r) \cap T = \{a\}$인 $r$이 있어 $B(a, r) - \{a\}$에서 $F = f$이므로, 특이점 (5)의 (iii)과 극 (6)에 의해 $a$는 $F$의 극이고 위수가 $f$에서와 같다. 따라서 $F$는 $G$ 위의 유리형 함수이고, 하나뿐인 것은 (2)이다.

**4의 증명.** $T$가 $G$ 안에 집적점을 갖지 않고 $T$의 모든 점에서 (나)가 성립하는 것은 [[identity-theorem|일치 정리]]의 (4)이다. $p/h$는 $G - T$에서 정칙이다([[complex-derivative-rules|복소 미분의 법칙]]의 (3)의 (iv)). $a \in T$라 하고 $h(z) = (z - a)^m v(z)$, $v(a) \ne 0$이라 하자. $p$가 영함수이면 $p/h$도 영함수이고 $a$는 제거가능 특이점이며, $p$의 영점 $a$에는 (나)가 성립하지 않는다. $p$가 영함수가 아니면 $p(z) = (z - a)^n u(z)$, $u(a) \ne 0$인 정칙함수 $u$가 있다. $p(a) \ne 0$이면 $n = 0$, $u = p$이고, $p(a) = 0$이면 [[identity-theorem|일치 정리]]의 (4)에 의해 (나)가 성립한다. $B(a, r) \subseteq G$이고 그 위에서 $v$가 $0$이 아닌 $r > 0$을 잡으면(복소 미분의 법칙의 (3)의 (i)) $0 < |z - a| < r$에서
$$
\frac{p(z)}{h(z)} = (z - a)^{n-m}\,\frac{u(z)}{v(z)}
$$
이고 $u/v$는 $B(a, r)$에서 정칙이며 $a$에서 $0$이 아니다. $n \ge m$이면 오른쪽은 $B(a, r)$ 위의 정칙함수의 제한이므로 $a$는 제거가능 특이점이다. $n < m$이면 극 (1)에 의해 $a$는 위수 $m - n$인 극이다. 국소성(특이점 (5), 극 (6))에 의해 $p/h$에서도 같다.

**5의 증명.** (i) $T = S_1 \cup S_2$는 (1)에 의해 $G$ 안에 집적점을 갖지 않는다. $a \in T$라 하고 $G_a$를 (1)의 열린집합이라 하자. $j = 1, 2$에서 $a$는 $f_j|_{G - T}$의 극이거나, $f_j$가 $a$에서 정칙이어서 제거가능 특이점이다. $k$를 이 가운데 극인 것의 위수 이상인 자연수라 하면, 극 (2)와 특이점 (4)의 (iii)에 의해 $a$는 $(z - a)^k f_1$과 $(z - a)^k f_2$의 제거가능 특이점이다. 특이점 (4)의 (ii)에 의해 $a$는 두 함수의 합 $(z - a)^k(f_1 + f_2)$와 곱 $(z - a)^{2k} f_1 f_2$의 제거가능 특이점이다. 따라서 $a$는 $f_1 + f_2$의 제거가능 특이점이거나 극이고, $f_1 f_2$에서도 그렇다.

(ii) $f = f_1$, $S = S_1$로 쓰고
$$
\begin{aligned}
A = \{&a \in G : \text{어떤 } r > 0 \text{에서} \\
&B(a, r) - \{a\} \subseteq G - S \text{ 이고} \\
&\text{그 위에서 } f = 0\}
\end{aligned}
$$
으로 두자. $a \in A$이고 $r$이 그 반지름이라 하자. $b \in B(a, r) - \{a\}$이면 $b$를 중심으로 하고 $B(a, r) - \{a\}$에 포함되는 열린 공 위에서 $f = 0$이므로 $b \in A$이다. 따라서 $A$는 열린집합이다. 이제 $a \in G - A$라 하자. 어떤 $r > 0$에서 $B(a, r) - \{a\} \subseteq G - S$이고 그 위에서 $f$가 $0$이 아님을 보인다. $a \in S$이면 극 (3)의 (iii)이다. $a \notin S$이고 $f(a) \ne 0$이면 $f$의 연속이다. $a \notin S$이고 $f(a) = 0$이면, 영점의 분류의 (가)가 성립하면 $a \in A$이므로 (나)가 성립하고, [[zeros-of-holomorphic-functions|정칙함수의 영점]]의 (2)이다. 이 공의 점 $b \ne a$에서는 $f(b) \ne 0$이고 $f$가 연속이므로 $b \notin A$이다. 따라서 $G - A$도 열린집합이다.

$G$는 연결이므로 $A = \emptyset$이거나 $A = G$이다([[connected-space]]의 (2)). $f(w) \ne 0$인 $w$ 가까이에서 $f$는 $0$이 아니므로 $w \notin A$이고, 따라서 $A = \emptyset$이다. 앞 문단에 의해 모든 $a \in G$에서 $B(a, r) - \{a\}$에 $f$의 영점이 없는 $r > 0$이 있고 모든 영점에서 (나)가 성립한다. 곧 $Z$는 $G$ 안에 집적점을 갖지 않는다.

$G - (S \cup Z)$에서 $1/f$는 정칙이다. $a \in Z$이면 극 (3)의 (i)에 의해 $a$는 $1/f$의 극이고 위수는 $f$의 영점 $a$의 중복도이다. $a \in S$이면 극 (3)의 (iii)에 의해 $a$는 $1/f$의 제거가능 특이점이고, 채운 함수는 $a$에서 영점을 가지며 중복도는 $f$의 극 $a$의 위수이다. $G - (S \cup Z)$에서 $1/f$는 $0$이 아니므로 나머지가 나온다.

**6의 증명.** $\nu(s)$를 $f$의 극 $s$의 위수라 하자. [[weierstrass-product-theorem|바이어슈트라스 곱 정리]]의 (5)에 의해 영점의 집합이 $S$이고 영점 $s$의 중복도가 $\nu(s)$인 정함수 $h$가 있다. $s \in S$라 하자. 극 (1)에 의해 어떤 공 $B(s, r)$에서 $z \ne s$이면 $f(z) = (z - s)^{-\nu(s)}u(z)$이고 $u(s) \ne 0$인 정칙함수 $u$가 있고, $h(z) = (z - s)^{\nu(s)}v(z)$, $v(s) \ne 0$이다. 따라서 $z \ne s$이면 $f(z)h(z) = u(z)v(z)$이고, $s$는 $fh$의 제거가능 특이점이며 채운 값은 $u(s)v(s) \ne 0$이다. (3)에 의해 $fh : \mathbb{C} - S \to \mathbb{C}$가 정하는 유리형 함수 $p$는 극을 갖지 않으므로 정함수이다. $\mathbb{C} - S$에서 $h(z) \ne 0$이므로 $f(z) = p(z)/h(z)$이다. $h$의 영점 $s$에서 $p(s) \ne 0$이므로 $p$와 $h$에 공통의 영점이 없다.

**7의 증명.** 곱 정리의 (5)로 영점의 집합과 중복도가 $Z$, $\mu$인 정함수 $p$와 $S$, $\nu$인 정함수 $h$를 잡는다. $p/h$가 정하는 유리형 함수 $f$는 (4)에 의해 극의 집합이 $S$이고 극 $s$의 위수가 $\nu(s)$이다. $p(s) \ne 0$이기 때문이다. $\mathbb{C} - S$에서 $f = p \cdot (1/h)$이고 $1/h$의 값은 $0$이 아니므로 $f$의 영점의 집합은 $Z$이고, $a \in Z$에서 $p(z) = (z - a)^{\mu(a)}u(z)$, $u(a) \ne 0$이면 $f(z) = (z - a)^{\mu(a)}u(z)/h(z)$이므로 중복도는 $\mu(a)$이다.

$f_1$과 $f_2$가 그런 유리형 함수라 하자. (6)의 증명의 $h$로 $p_1 = f_1 h$, $p_2 = f_2 h$가 정하는 두 정함수를 만들면, $S$의 점에서 값이 $0$이 아니고 $\mathbb{C} - S$에서 $h$가 $0$이 아니므로 둘 다 영점의 집합이 $Z$이고 영점 $a$의 중복도가 $\mu(a)$이다. [[weierstrass-factorization-theorem|바이어슈트라스 인수분해 정리]]의 (2)에 의해 $p_2(z) = \exp(g(z))\,p_1(z)$인 정함수 $g$가 있다. 거기서 정한 "영함수가 아니다"는 조건은, $Z$가 집적점을 갖지 않아 $\mathbb{C}$와 다르므로 성립한다. $\mathbb{C} - S$에서 $h$로 나누면 $f_2 = \exp(g)f_1$이다. 거꾸로 $\exp(g)$는 영점이 없는 정함수이므로 $\exp(g)f_1$의 영점과 극과 그 중복도와 위수는 $f_1$과 같다(극 (4)와 영점의 꼴).
:::

## 예시와 반례

:::example[약분되는 유리함수]
$p(z) = z^2 - 1$, $h(z) = (z - 1)^2$이라 합시다. $h$의 영점 $1$의 중복도는 $m = 2$이고 $p$의 영점 $1$의 중복도는 $n = 1$이므로, (4)에 의해 $1$은 $p/h$의 위수 $1$인 극입니다. $p/h$가 정하는 $\mathbb{C}$ 위의 유리형 함수의 값은 $z \ne 1$에서 $(z + 1)/(z - 1)$입니다. 거꾸로 $h/p$에서는 $p$의 두 영점 가운데 $-1$만 극으로 남고 $1$은 메워집니다. 그 유리형 함수의 값은 $z \ne -1$에서 $(z - 1)/(z + 1)$이고 $1$에서 $0$입니다.
:::

:::example[감마함수와 제타 함수]
[[extended-gamma-function|감마함수의 연장과 극]]의 $\Gamma$는 $0$ 이하의 정수를 뺀 평면에서 정칙이고 뺀 점은 모두 단순극입니다(그 항목의 (1), (3)). 정수의 집합은 집적점을 갖지 않으므로 $\Gamma$는 $\mathbb{C}$ 위의 유리형 함수입니다. 이것은 (6)의 꼴로 이미 쓰여 있습니다. $\Gamma(s) = 1/\mathsf{G}(s)$이고 $\mathsf{G}$는 $0$ 이하의 정수에서만 $0$이 되고 그 중복도가 모두 $1$인 정함수입니다([[zeros-of-reciprocal-gamma]]의 (1)과 (2)). [[zeta-continuation|제타 함수의 연장]]의 $\zeta : \mathbb{H}_0 - \{1\} \to \mathbb{C}$는 그 항목의 (2)에 의해 $\mathbb{H}_0$ 위의 유리형 함수이고 극의 집합은 $\{1\}$입니다.
:::

:::counterexample[진성 특이점이 있는 함수 exp(1/z)]
$z$에서의 값이 $\exp(1/z)$인 함수는 $\mathbb{C} - \{0\}$에서 정칙이지만 $0$은 진성 특이점입니다([[singularity-examples|고립 특이점의 예]]의 (3)에서 $m = 0$). 그래서 이 함수는 $\mathbb{C} - \{0\}$ 위의 유리형 함수이지만 $\mathbb{C}$ 위의 유리형 함수는 아닙니다.
:::

:::counterexample[극이 0으로 모이는 함수]
$0$이 아닌 정수 $n$마다 $z_n = 1/(2\pi i n)$으로 두고 $T$를 이 점 전체의 집합이라 합시다. $\exp(1/z) = 1$인 $z \ne 0$은 정확히 $T$의 점입니다([[complex-exponential-is-onto|복소 지수함수의 상]]의 (3)). $k(z) = \exp(1/z) - 1$의 도함수 $-\exp(1/z)/z^2$은 $0$이 아니므로 $T$의 점은 $k$의 중복도 $1$인 영점이고, $1/k$의 단순극입니다. 양의 실수 $r$보다 절댓값이 큰 $T$의 점은 유한 개이므로 $T$는 $\mathbb{C} - \{0\}$ 안에 집적점을 갖지 않고, $1/k$는 $\mathbb{C} - \{0\}$ 위의 유리형 함수입니다. 그러나 $0$은 $T$의 집적점이므로 $1/k$는 $\mathbb{C}$ 위의 유리형 함수의 제한이 아닙니다. 그런 유리형 함수가 있다면 (2)를 $\mathbb{C} - \{0\}$에서 쓸 때 $T$의 점이 모두 그 극이어야 하는데, 극의 집합은 $\mathbb{C}$에 집적점을 갖지 않기 때문입니다.
:::

## 확인 질문

:::check[합 $f_1 + f_2$의 극의 집합은 언제나 $S_1 \cup S_2$인가?]
아닙니다. $\mathbb{C}$에서 $f_1(z) = 1/z$, $f_2(z) = 1 - 1/z$이면 $S_1 = S_2 = \{0\}$이지만 합은 값이 $1$인 상수함수이고 극이 없습니다. 극의 집합은 $S_1 \cup S_2$의 부분집합입니다. 한쪽에만 있는 극은 [[pole-and-its-order|극과 극의 위수]]의 (5)에 의해 합의 극으로 남습니다.
:::

:::check[(5)의 (ii)에서 $G$가 영역이라는 가정을 빼면 어떻게 되는가?]
$G = B(0, 1) \cup B(3, 1)$이고 $f_1$이 $B(0, 1)$에서 $0$, $B(3, 1)$에서 $1$이라 합시다. $f_1$은 정칙이고 영함수가 아니지만 영점의 집합 $B(0, 1)$은 $G$ 안에 집적점을 갖습니다. $1/f_1$을 $B(0, 1)$에서 정할 방법이 없습니다.
:::

:::check[영점도 극도 없는 $\mathbb{C}$ 위의 유리형 함수는 어떤 것인가?]
정확히 $\exp(g(z))$ 꼴의 함수입니다. 극이 없으므로 정함수이고, 영점이 없는 정함수는 [[weierstrass-factorization-theorem|바이어슈트라스 인수분해 정리]]의 (1)에 의해 이 꼴입니다. (7)에서 $Z = S = \emptyset$이고 $f_1$이 상수함수 $1$인 경우이기도 합니다.
:::
