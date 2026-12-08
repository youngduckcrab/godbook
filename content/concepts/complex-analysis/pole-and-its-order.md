---
title: 극과 극의 위수
title_en: Poles and Their Orders
aliases: [극의 위수, 단순극, order of a pole, simple pole]
kind: theorem
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "고립 특이점 a 가 f 의 극이면 (z − a)^m f 가 제거가능 특이점인 자연수 m 가운데 가장 작은 것을 극의 위수라 한다. a 가 위수 m 인 극인 것은 정확히 g(a) ≠ 0 인 정칙함수 g 로 f = g/(z − a)^m 일 때이다. 중복도 m 인 영점의 역수는 위수 m 인 극을 갖고, 그 역도 성립한다. 0 이 아닌 정칙함수를 곱하거나 제거가능 함수나 위수가 더 작은 극을 더해도 위수는 그대로이고, 위수는 a 둘레의 작은 원판에서만 정해진다. 위수 m, n 인 두 극의 곱은 위수 m + n 이고, k < m 이면 (z − a)^k f 는 위수 m − k 이다."
requires: [isolated-singularity, riemann-removable-singularity-theorem, well-ordering-principle, zeros-of-holomorphic-functions, complex-number, complex-field, modulus-of-complex-number, power-of-a-complex-number, complex-plane-as-metric-space, open-ball, open-ball-is-open, open-set-in-metric-space, limit-of-complex-function, complex-derivative, complex-derivative-rules, holomorphic-derivatives-and-cauchy-estimates, complex-exponential-function, derivative-of-complex-exponential, complex-exponential-is-onto, trigonometric-values-and-pi-estimates]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "5.1절, Definition 5.1.2 (p.122); 5.2절 Isolated singularities, 5.2.1 소절, Corollary 5.2.3 과 증명, Definition 5.2.4 와 그 뒤 문단 (p.126)"
    checked: original
    note: "출처 Corollary 5.2.3(p.126)은 (i) p 가 극이면 (z − p)^k f 가 제거가능 특이점인 k ∈ ℕ 이 있고, (ii) 거꾸로 (z − p)^k f 가 p 가까이에서 유계(제거가능 특이점)인 k 가 있으면 p 는 극이거나 제거가능 특이점이라는 것이다. 이 사이트는 (i)의 꼴을 극의 정의로 삼았고(고립 특이점 항목), (ii)는 이 항목 (2)의 ⇒ 방향이다. 출처 Definition 5.2.4 는 (z − p)^k f 가 p 가까이에서 유계인 가장 작은 k ∈ ℕ 을 극의 위수(order), 위수 1 인 극을 simple pole 이라 정의하며, 리만 정리에 의해 이것은 이 항목의 정의와 같다. 그 뒤 문단은 증명한 것을 'f(z) = g(z)/(z − p)^k, g 는 정칙, g(p) ≠ 0, k 는 극의 위수'로 요약하고(이 항목 (1)의 ⇒), 'f 가 위수 k 인 영점을 가지면 1/f 는 위수 k 인 극을 갖고, f 가 위수 k 인 극을 가지면 1/f 는 제거가능 특이점을 가지며 채운 함수는 위수 k 인 영점을 갖는다'고 적는다(이 항목 (3)의 (i)과 (iii)). 출처 Definition 5.1.2(p.122)는 영점의 차수를 order 라 하고 multiplicity 라고도 부른다. 이 사이트는 영점에는 '중복도'를, 극에는 '극의 위수'를 쓴다. 출처 Corollary 5.2.3 의 (i)의 증명은 f 가 ∞ 로 가므로 1/f 가 0 으로 간다는 것에서 시작하고, (ii)의 증명은 (z − p)^k f 를 채운 함수를 (z − p)^ℓ φ 로 써서 ℓ 과 k 를 비교한다. 이 항목의 (1)의 증명은 위수의 최소성과 리만 정리 (2)만 쓴다."
  - ref: beck-first-course-complex-analysis
    loc: "Classification of Singularities 절, Proposition singbasics (b) 의 증명, Corollary cor_orderofpole 과 증명, order 의 정의와 그 뒤 문단, Example ex_sinoverz3, source/sec_classificationsingul.ptx:220–368, 554–569; 9장 연습문제 1, 2, source/exercises-chap9.ptx:4–56; 5장 연습문제 ex_5_1, source/exercises-chap5.ptx:102–201"
    checked: original
    note: "출처 Corollary cor_orderofpole(323–338줄)은 f 가 z₀ 에서 극을 갖는 것은 정확히 양의 정수 m 과 g(z₀) ≠ 0 인 정칙함수 g 가 있어 구멍 뚫린 원판에서 f(z) = g(z)/(z − z₀)^m 일 때이고, 극이면 m 이 하나뿐이라는 것이다. 그 m 을 극의 위수(order)라 정의한다(350–358줄). 이 사이트는 위수를 '(z − a)^m f 가 제거가능한 가장 작은 자연수'로 정의하고 출처의 꼴은 (1)로 증명한다. 출처 Proposition singbasics (b)의 증명(220–318줄)은 (z − z₀)^{n+1} f → 0 인 가장 작은 0 이상의 정수 n 을 골라 (z − z₀)^n f 를 채운 함수가 z₀ 에서 0 이 아님을 쓴다. 이 항목 (1)의 ⇒ 방향의 증명도 가장 작은 지수와 리만 정리를 쓴다는 점에서 같은 발상이다. 그 뒤 문단(360–368줄)은 f 가 중복도 m 인 영점을 갖는 것은 정확히 1/f 가 위수 m 인 극을 가질 때라고 적는다(이 항목 (3)). 출처 Example ex_sinoverz3(554–569줄)은 sin(z)/z³ 의 극 0 의 위수가 3 이 아니라 2 라는 것을 급수 전개로 보인다. 반례 '$(\\exp(z) - 1)/z^3$의 위수' 는 분자의 영점이 위수를 줄인다는 같은 발상을 sin 대신 exp 로 보인다. 9장 연습문제 1(4–13줄)은 중복도 m 인 영점의 역수가 위수 m 인 극인 까닭을 설명하라는 것으로 이 항목 (3)의 (i)이고, 연습문제 2(14–56줄)는 1/(1 − exp(z)) 등의 극과 위수를 구하라는 것이다. 예시 '$1/(\\exp(z^2) - 1)$의 극' 은 exp − 1 의 영점에서 생기는 극이라는 점에서 그 물음과 같은 발상이다. 5장 연습문제 ex_5_1(exercises-chap5.ptx:102–201)은 원 C[0, 3] 위에서 exp z/z³ 를 적분하게 한다. 예시 '$\\exp(z)/z^3$의 극' 은 같은 함수이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인. 극의 곱과 (z−a)^k f 의 위수를 진술에 올렸다"
added: 2026-12-08
---

:::statement
고립 특이점, 제거가능 특이점, 채운 함수, 극, $(z - a)^k f$와 국소성은 [[isolated-singularity|고립 특이점]]의 것이다. 영점, (가)와 (나), 영점의 중복도는 [[zeros-of-holomorphic-functions|정칙함수의 영점]]의 것이다. 자연수 전체의 집합 $\mathbb{N} = \{1, 2, 3, \dots\}$과 최소 원소는 [[well-ordering-principle|정렬 원리]]의 것이다. 복소수는 [[complex-number]], 체 $\mathbb{C}$의 연산은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]], 거듭제곱은 [[power-of-a-complex-number]]의 것이다. $\mathbb{C}$의 거리와 열린 공 $B(c, r)$는 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이고, 열린집합은 [[open-set-in-metric-space]]의 $(\mathbb{C}, d)$에서의 것이다. 극한 $\lim_{z \to a}$는 [[limit-of-complex-function|복소함수의 극한]]의 것이고, 정칙함수는 [[complex-derivative|복소 미분]]의 것이다.

아래에서 $G$는 $(\mathbb{C}, d)$의 열린집합이고 $a \in G$이며, $f : G - \{a\} \to \mathbb{C}$는 정칙함수이다.

**극의 위수.** $a$가 $f$의 극이면 집합
$$
\begin{aligned}
&A_f = \{m \in \mathbb{N} : \\
&\quad a\text{가 } (z - a)^m f \text{의} \\
&\quad \text{제거가능 특이점이다}\}
\end{aligned}
$$
는 극의 정의에 의해 공집합이 아니므로 [[well-ordering-principle|정렬 원리]]의 (2)에 의해 최소 원소를 갖는다. 이 최소 원소를 $f$의 극 $a$의 **위수**(order)라 하고, $a$를 $f$의 **위수 $m$인 극**이라 한다. 이것을 **극의 위수**라고도 한다. 위수가 $1$인 극을 **단순극**(simple pole)이라 한다. 영점의 중복도와 구별하여, 극에는 늘 "극의 위수"라는 말을 쓴다.

다음이 성립한다.

1. (**극의 꼴**) $m$이 자연수일 때, $a$가 $f$의 위수 $m$인 극인 것은 정확히 정칙함수 $g : G \to \mathbb{C}$가 있어 $g(a) \ne 0$이고 $G - \{a\}$의 모든 $z$에서
   $$
   f(z) = \frac{g(z)}{(z - a)^m}
   $$
   일 때이다. 이때 그런 $g$는 하나뿐이고, $(z - a)^m f$를 $a$에서 채운 함수이며,
   $$
   g(a) = \lim_{z \to a} (z - a)^m f(z)
   $$
   이다. 특히 극의 위수는 $f$와 $a$로 하나로 정해지고, 위의 꼴로 쓸 때의 지수 $m$도 하나뿐이다.
2. (거듭제곱을 곱해 메워지는 것) $k$가 자연수이면, $a$가 $(z - a)^k f$의 제거가능 특이점인 것은 정확히 $a$가 $f$의 제거가능 특이점이거나 위수가 $k$ 이하인 극일 때이다. 따라서 $a$가 $f$의 위수 $m$인 극이면, $0 \le k < m$인 정수 $k$에서 $a$는 $(z - a)^k f$의 제거가능 특이점이 아니고, $k \ge m$인 정수 $k$에서는 제거가능 특이점이다.
3. (영점과 극)
   - (i) $h : G \to \mathbb{C}$가 정칙함수이고 $a$가 $h$의 영점이며 (나)가 성립하고 그 중복도가 $m$이라 하자. $G - \{a\}$의 모든 $z$에서 $h(z) \ne 0$이면, $z$에서의 값이 $1/h(z)$인 함수 $G - \{a\} \to \mathbb{C}$는 $a$를 위수 $m$인 극으로 갖는다. [[zeros-of-holomorphic-functions|정칙함수의 영점]]의 (2)에 의해 $B(a, r) \subseteq G$이고 $B(a, r) - \{a\}$에서 $h$가 $0$이 아닌 실수 $r > 0$이 있으므로, $G$를 $B(a, r)$로 바꾸면 이 가정은 늘 성립한다.
   - (ii) $h : G \to \mathbb{C}$가 정칙함수이고 $h(a) = 0$이며, 어떤 실수 $r > 0$에서 $B(a, r) \subseteq G$이고 $0 < |z - a| < r$인 모든 복소수 $z$에서 $h(z) \ne 0$이면, 영점 $a$에서 (나)가 성립한다.
   - (iii) $a$가 $f$의 위수 $m$인 극이면 실수 $r > 0$이 있어 $B(a, r) \subseteq G$이고, $0 < |z - a| < r$인 모든 복소수 $z$에서 $f(z) \ne 0$이다. 이 $r$과 $V = B(a, r)$에 대하여, $z$에서의 값이 $1/f(z)$인 함수 $V - \{a\} \to \mathbb{C}$는 $a$를 제거가능 특이점으로 갖고, 그것을 $a$에서 채운 함수 $Q : V \to \mathbb{C}$는 $Q(a) = 0$이며, 영점 $a$에서 (나)가 성립하고 그 중복도는 $m$이다.
4. (영이 아닌 정칙함수를 곱하기) $a$가 $f$의 위수 $m$인 극이고 $\psi : G \to \mathbb{C}$가 정칙함수이며 $\psi(a) \ne 0$이면, $z$에서의 값이 $\psi(z) f(z)$인 함수 $G - \{a\} \to \mathbb{C}$는 $a$를 위수 $m$인 극으로 갖는다.
5. (위수가 작은 것을 더하기) $a$가 $f$의 위수 $m$인 극이고 $q : G - \{a\} \to \mathbb{C}$가 정칙함수이며, $a$가 $q$의 제거가능 특이점이거나 위수가 $m$보다 작은 극이면, $a$는 $f + q$의 위수 $m$인 극이다.
6. (위수의 국소성) $U$가 열린집합이고 $a \in U \subseteq G$이면, $a$가 $f$의 위수 $m$인 극인 것은 정확히 $f|_{U - \{a\}}$의 위수 $m$인 극일 때이다. 또 $G'$이 열린집합이고 $a \in G'$이며 $q : G' - \{a\} \to \mathbb{C}$가 정칙함수이고, 어떤 실수 $r > 0$에서 $B(a, r) \subseteq G \cap G'$이며 $0 < |z - a| < r$인 모든 복소수 $z$에서 $f(z) = q(z)$이면, $a$가 $f$의 위수 $m$인 극인 것은 정확히 $q$의 위수 $m$인 극일 때이다.
7. (극의 곱) $a$가 $f$의 위수 $m$인 극이고 $q : G - \{a\} \to \mathbb{C}$가 정칙함수이며 $a$가 $q$의 위수 $n$인 극이면, $z$에서의 값이 $f(z) q(z)$인 함수 $fq : G - \{a\} \to \mathbb{C}$는 $a$를 위수 $m + n$인 극으로 갖는다.
8. (거듭제곱을 곱해 위수 줄이기) $a$가 $f$의 위수 $m$인 극이고 $k$가 $0 \le k < m$인 정수이면, $a$는 $(z - a)^k f$의 위수 $m - k$인 극이다.
:::

:::english
Isolated singularities, removable singularities, filled functions, poles, $(z - a)^k f$ and locality are those of the entry on isolated singularities. Zeros, (a) and (b), and the multiplicity of a zero are those of the entry on zeros of holomorphic functions. The set $\mathbb{N} = \{1, 2, 3, \dots\}$ of natural numbers and least elements are those of the entry on the well-ordering principle. Complex numbers are those of the entry on complex numbers, the operations of the field $\mathbb{C}$ those of the entry on the field of complex numbers, the modulus that of the entry on the modulus, and powers those of the entry on powers of a complex number. The metric of $\mathbb{C}$ and open balls $B(c, r)$ are those of the entry on the metric of the complex plane, and open sets are those of the entry on open sets in a metric space, in $(\mathbb{C}, d)$. Limits $\lim_{z \to a}$ are those of the entry on limits of complex functions, and holomorphic functions are those of the entry on the complex derivative.

Below, $G$ is an open set of $(\mathbb{C}, d)$, $a \in G$, and $f : G - \{a\} \to \mathbb{C}$ is a holomorphic function.

**Order of a pole.** If $a$ is a pole of $f$, then the set
$$
\begin{aligned}
&A_f = \{m \in \mathbb{N} : \\
&\quad a\text{ is a removable singularity} \\
&\quad \text{of } (z - a)^m f\}
\end{aligned}
$$
is nonempty by the definition of a pole, so by the well-ordering principle (2) it has a least element. This least element is called the **order** of the pole $a$ of $f$, and $a$ is called a **pole of order $m$** of $f$. It is also called the **order of the pole**. A pole of order $1$ is called a **simple pole**. To distinguish it from the multiplicity of a zero, we always say "order of the pole" for poles.

The following hold.

1. (**Form of a pole**) For a natural number $m$, $a$ is a pole of order $m$ of $f$ exactly when there is a holomorphic function $g : G \to \mathbb{C}$ with $g(a) \ne 0$ and
   $$
   f(z) = \frac{g(z)}{(z - a)^m}
   $$
   for all $z$ in $G - \{a\}$. Such a $g$ is then unique, it is the filled function of $(z - a)^m f$ at $a$, and
   $$
   g(a) = \lim_{z \to a} (z - a)^m f(z).
   $$
   In particular the order of a pole is uniquely determined by $f$ and $a$, and so is the exponent $m$ in the form above.
2. (Filling by multiplying a power) If $k$ is a natural number, then $a$ is a removable singularity of $(z - a)^k f$ exactly when $a$ is a removable singularity of $f$ or a pole of order at most $k$. Hence, if $a$ is a pole of order $m$ of $f$, then $a$ is not a removable singularity of $(z - a)^k f$ for integers $0 \le k < m$, and is a removable singularity of it for integers $k \ge m$.
3. (Zeros and poles)
   - (i) Let $h : G \to \mathbb{C}$ be a holomorphic function, $a$ a zero of $h$ at which (b) holds with multiplicity $m$. If $h(z) \ne 0$ for all $z$ in $G - \{a\}$, then the function $G - \{a\} \to \mathbb{C}$ whose value at $z$ is $1/h(z)$ has $a$ as a pole of order $m$. By (2) of the entry on zeros of holomorphic functions there is a real $r > 0$ with $B(a, r) \subseteq G$ such that $h$ is nonzero on $B(a, r) - \{a\}$, so replacing $G$ by $B(a, r)$ this hypothesis always holds.
   - (ii) If $h : G \to \mathbb{C}$ is a holomorphic function with $h(a) = 0$ and, for some real $r > 0$, $B(a, r) \subseteq G$ and $h(z) \ne 0$ for all complex $z$ with $0 < |z - a| < r$, then (b) holds at the zero $a$.
   - (iii) If $a$ is a pole of order $m$ of $f$, then there is a real $r > 0$ with $B(a, r) \subseteq G$ and $f(z) \ne 0$ for all complex $z$ with $0 < |z - a| < r$. For this $r$ and $V = B(a, r)$, the function $V - \{a\} \to \mathbb{C}$ whose value at $z$ is $1/f(z)$ has $a$ as a removable singularity; its filled function $Q : V \to \mathbb{C}$ at $a$ satisfies $Q(a) = 0$, (b) holds at the zero $a$, and its multiplicity is $m$.
4. (Multiplying by a nonzero holomorphic function) If $a$ is a pole of order $m$ of $f$ and $\psi : G \to \mathbb{C}$ is a holomorphic function with $\psi(a) \ne 0$, then the function $G - \{a\} \to \mathbb{C}$ whose value at $z$ is $\psi(z) f(z)$ has $a$ as a pole of order $m$.
5. (Adding something of smaller order) If $a$ is a pole of order $m$ of $f$, $q : G - \{a\} \to \mathbb{C}$ is a holomorphic function, and $a$ is a removable singularity of $q$ or a pole of order less than $m$, then $a$ is a pole of order $m$ of $f + q$.
6. (Locality of the order) If $U$ is an open set with $a \in U \subseteq G$, then $a$ is a pole of order $m$ of $f$ exactly when it is a pole of order $m$ of $f|_{U - \{a\}}$. Moreover, if $G'$ is an open set with $a \in G'$, $q : G' - \{a\} \to \mathbb{C}$ is a holomorphic function, and for some real $r > 0$ we have $B(a, r) \subseteq G \cap G'$ and $f(z) = q(z)$ for all complex $z$ with $0 < |z - a| < r$, then $a$ is a pole of order $m$ of $f$ exactly when it is a pole of order $m$ of $q$.
7. (Product of poles) If $a$ is a pole of order $m$ of $f$, $q : G - \{a\} \to \mathbb{C}$ is a holomorphic function, and $a$ is a pole of order $n$ of $q$, then the function $fq : G - \{a\} \to \mathbb{C}$ whose value at $z$ is $f(z) q(z)$ has $a$ as a pole of order $m + n$.
8. (Lowering the order by a power) If $a$ is a pole of order $m$ of $f$ and $k$ is an integer with $0 \le k < m$, then $a$ is a pole of order $m - k$ of $(z - a)^k f$.
:::

## 직관

영점의 중복도는 "$(z - a)$가 몇 번 곱해져 있는가"였습니다. 극의 위수는 거꾸로 "$(z - a)$로 몇 번 나뉘어 있는가"입니다. (1)은 이것을 그대로 말합니다. 위수 $m$인 극은 $a$에서 $0$이 아닌 정칙함수를 $(z - a)^m$으로 나눈 것이고, (3)은 그래서 중복도 $m$인 영점의 역수가 위수 $m$인 극이라는 것입니다.

위수를 "메우는 데 필요한 가장 작은 거듭제곱"으로 정의하면, (1)에서 $g(a) \ne 0$인 까닭이 보입니다. $g(a) = 0$이었다면 [[riemann-removable-singularity-theorem|리만 제거가능 특이점 정리]]의 (2)로 $g$에서 $z - a$를 하나 떼어 낼 수 있고, 그러면 한 번 덜 곱해도 메워져 최소성에 어긋납니다.

(4)와 (5)는 계산에서 자주 씁니다. 위수는 "가장 심하게 나뉜 정도"이므로 $a$에서 $0$이 아닌 인수를 곱해도, 덜 심하게 나뉜 것을 더해도 바뀌지 않습니다. 다만 위수가 같은 두 극을 더하면 나누어진 정도가 상쇄되어 위수가 줄거나 제거가능해질 수 있으므로 (5)에는 "더 작은 위수"라는 가정이 있습니다.

## 증명

:::idea
(1)의 ⇒ 방향은 위수의 최소성으로, 채운 함수가 $a$에서 $0$이면 리만 정리의 (2)로 $z - a$를 하나 더 떼어 내어 어긋남을 얻습니다. 나머지는 (1)의 꼴 $f = g/(z - a)^m$을 계산에 씁니다.
:::

:::hint
(1)의 ⇐ 방향에서 $(z - a)^k f$($k < m$)가 메워진다고 하면, $g$가 $(z - a)^{m-k}$와 정칙함수의 곱이 되어 $g(a) = 0$입니다.
:::

:::proof
**(1)의 증명.** ⇒ 방향. $a$가 $f$의 위수 $m$인 극이라 하고, $(z - a)^m f$를 $a$에서 채운 함수를 $g$라 합시다. $G - \{a\}$에서 $g(z) = (z - a)^m f(z)$이므로 $f(z) = g(z)/(z - a)^m$입니다. $g(a) \ne 0$임을 보입니다. $g(a) = 0$이라 하면 [[riemann-removable-singularity-theorem|리만 제거가능 특이점 정리]]의 (2)에 의해 $G$의 모든 $z$에서 $g(z) = (z - a) g_1(z)$인 정칙함수 $g_1 : G \to \mathbb{C}$가 있습니다. $z \in G - \{a\}$에서 $(z - a)^m f(z) = (z - a) g_1(z)$이고 $z - a \ne 0$이므로 $(z - a)^{m-1} f(z) = g_1(z)$입니다. 곧 $a$는 $(z - a)^{m-1} f$의 제거가능 특이점입니다. $m = 1$이면 이것은 $a$가 $f$의 제거가능 특이점이라는 뜻이라 $a$가 극이라는 것과 어긋나고, $m \ge 2$이면 $m - 1 \in A_f$라서 $m$이 $A_f$의 최소 원소라는 것과 어긋납니다. 따라서 $g(a) \ne 0$입니다.

⇐ 방향. $g$가 진술의 조건을 만족한다고 합시다. $G - \{a\}$에서 $(z - a)^m f(z) = g(z)$이므로 $a$는 $(z - a)^m f$의 제거가능 특이점이고 채운 함수는 $g$입니다. $0 \le k < m$인 정수 $k$에서 $a$가 $(z - a)^k f$의 제거가능 특이점이라 하고 채운 함수를 $F_k$라 합시다. $z$에서의 값이 $(z - a)^{m-k} F_k(z)$인 함수 $G \to \mathbb{C}$와 $g$는 둘 다 정칙이라 $a$에서 연속이고([[isolated-singularity|고립 특이점]]의 (2), [[complex-derivative-rules|복소 미분의 법칙]]의 (2), [[complex-derivative|복소 미분]]의 (3)), $z \in G - \{a\}$에서
$$
\begin{aligned}
&(z - a)^{m-k} F_k(z) \\
&\quad = (z - a)^{m-k} (z - a)^k f(z) \\
&\quad = (z - a)^m f(z) = g(z)
\end{aligned}
$$
입니다. [[isolated-singularity|고립 특이점]]의 (3)의 (i)에 의해 $a$에서도 같으므로 $g(a) = 0^{m-k} F_k(a) = 0$인데([[power-of-a-complex-number|복소수의 거듭제곱]]의 (3)의 (i), $m - k \ge 1$), 이것은 $g(a) \ne 0$과 어긋납니다. 따라서 $k = 0$에서 $a$는 $f$의 제거가능 특이점이 아니므로 $m \in A_f$에 의해 $a$는 $f$의 극이고, $1 \le k < m$인 자연수 $k$는 $A_f$에 들지 않으므로 $m$은 $A_f$의 최소 원소입니다. 곧 $a$는 위수 $m$인 극입니다.

$g$가 하나뿐이라는 것과 극한. 두 함수 $g$, $\tilde g$가 조건을 만족하면 $G - \{a\}$에서 둘 다 $(z - a)^m f$와 같으므로 둘 다 $(z - a)^m f$를 채운 함수이고, 고립 특이점의 (3)의 (ii)에 의해 $g = \tilde g$이며 $g(a) = \lim_{z \to a} (z - a)^m f(z)$입니다. 위수는 $A_f$의 최소 원소로 정해지므로 하나뿐이고, 위 꼴로 쓰이는 지수 $m$은 ⇐ 방향에 의해 위수와 같으므로 하나뿐입니다.

**(2)의 증명.** ⇐ 방향. $a$가 $f$의 제거가능 특이점이면 고립 특이점의 (4)의 (iii)에 의해 $a$는 $(z - a)^k f$의 제거가능 특이점입니다. $a$가 $f$의 위수 $m \le k$인 극이면 $a$는 $(z - a)^m f$의 제거가능 특이점이고, 고립 특이점의 (4)의 (iii)과 (2)에 의해 $(z - a)^{k-m}\bigl((z - a)^m f\bigr) = (z - a)^k f$의 제거가능 특이점입니다.

⇒ 방향. $a$가 $(z - a)^k f$의 제거가능 특이점이고 $f$의 제거가능 특이점이 아니라 합시다. 그러면 극의 정의에 의해 $a$는 $f$의 극이고, $k \in A_f$이므로 위수는 $A_f$의 최소 원소로서 $k$ 이하입니다.

마지막 문장. $a$가 위수 $m$인 극이면 $f$의 제거가능 특이점이 아니므로($k = 0$), 그리고 $1 \le k < m$이면 $k$가 위수보다 작아 $A_f$에 들지 않으므로, $(z - a)^k f$는 제거가능하지 않습니다. $k \ge m$이면 방금 보인 ⇐ 방향에 의해 제거가능합니다.

**(3)의 증명.** (i) (나)에 의해 정칙함수 $g : G \to \mathbb{C}$가 있어 $g(a) \ne 0$이고 $G$에서 $h(z) = (z - a)^m g(z)$입니다. $z \in G - \{a\}$이면 $h(z) \ne 0$이므로 $g(z) \ne 0$이고, $g(a) \ne 0$이므로 $g$는 $G$의 어느 점에서도 $0$이 아닙니다. [[complex-derivative-rules|복소 미분의 법칙]]의 (3)의 (iii)에 의해 $1/g : G \to \mathbb{C}$는 정칙함수이고 $(1/g)(a) \ne 0$이며, $z \in G - \{a\}$에서 $1/h(z) = (1/g)(z)/(z - a)^m$입니다. 따라서 (1)에 의해 $a$는 $1/h$의 위수 $m$인 극입니다.

(ii) [[zeros-of-holomorphic-functions|정칙함수의 영점]]의 (1)에 의해 (가)와 (나) 가운데 정확히 하나가 성립하므로 (가)가 성립하지 않음을 보이면 됩니다. (가)라면 $B(a, r') \subseteq G$이고 $B(a, r')$에서 $h = 0$인 실수 $r' > 0$이 있습니다. $s = \min(r, r')/2$로 두고 $z = a + s$라 하면 $0 < |z - a| = s < r$이고 $|z - a| < r'$이므로 $h(z) \ne 0$이면서 $h(z) = 0$이어서 모순입니다.

(iii) (1)에 의해 $g(a) \ne 0$인 정칙함수 $g : G \to \mathbb{C}$로 $G - \{a\}$에서 $f(z) = g(z)/(z - a)^m$입니다. [[complex-derivative-rules|복소 미분의 법칙]]의 (3)의 (i)에 의해 실수 $r > 0$이 있어 $B(a, r) \subseteq G$이고 $B(a, r)$의 모든 점에서 $g(z) \ne 0$입니다. 따라서 $0 < |z - a| < r$이면 $f(z) = g(z)/(z - a)^m \ne 0$입니다. $V = B(a, r)$는 열린집합이고([[open-ball-is-open|열린 공은 열린집합]]의 (1)), $g|_V$는 정칙이며([[complex-derivative|복소 미분]]의 (4)의 (i)) $V$에서 $0$이 아니므로, $z \in V$에서 $Q(z) = (z - a)^m / g(z)$로 정한 $Q : V \to \mathbb{C}$는 고립 특이점의 (2)와 복소 미분의 법칙의 (2), (3)의 (iii)에 의해 정칙함수입니다. $z \in V - \{a\}$이면 $Q(z) = 1/f(z)$이므로 $1/f$는 정칙함수 $Q$의 제한이고([[isolated-singularity|고립 특이점]]의 (4)의 (i)), $Q$가 $1/f$를 $a$에서 채우는 함수이며 $Q(a) = 0$입니다. $Q = (z - a)^m \cdot (1/g|_V)$이고 $(1/g|_V)(a) \ne 0$이므로 (나)가 성립하며, 영점의 (1)의 유일성에 의해 중복도는 $m$입니다.

**(4)의 증명.** (1)의 $g$로 $G - \{a\}$에서 $\psi(z) f(z) = \psi(z) g(z) / (z - a)^m$이고, $\psi g$는 복소 미분의 법칙의 (2)에 의해 정칙이며 $(\psi g)(a) = \psi(a) g(a) \ne 0$입니다. $z$에서의 값이 $\psi(z) f(z)$인 함수는 정칙함수이고(같은 법칙과 제한), (1)에 의해 $a$를 위수 $m$인 극으로 갖습니다.

**(5)의 증명.** $k = m - 1$로 두면 $k \ge 0$이고, $a$가 $(z - a)^k q$의 제거가능 특이점입니다. $k = 0$이면 위수가 $1$보다 작은 극은 없으므로 $a$는 $q$의 제거가능 특이점이고, $k \ge 1$이면 (2)에 의해 그렇습니다. 그 채운 함수를 $H$라 하면 고립 특이점의 (4)의 (iii)과 (2)에 의해 $a$는 $(z - a)^m q$의 제거가능 특이점이고 채운 함수의 $z$에서의 값은 $(z - a) H(z)$이며, 그 $a$에서의 값은 $0$입니다. (1)의 $g$는 $(z - a)^m f$를 채운 함수이므로, 고립 특이점의 (4)의 (ii)에 의해 $a$는 $(z - a)^m f + (z - a)^m q = (z - a)^m (f + q)$의 제거가능 특이점이고 채운 함수 $\tilde g(z) = g(z) + (z - a) H(z)$는 $\tilde g(a) = g(a) \ne 0$을 만족합니다. $f + q$는 정칙함수이고 $G - \{a\}$에서 $(f + q)(z) = \tilde g(z)/(z - a)^m$이므로 (1)에 의해 $a$는 $f + q$의 위수 $m$인 극입니다.

**(6)의 증명.** 고립 특이점의 (5)의 (i)에 의해 모든 자연수 $k$에서 $a$가 $(z - a)^k f$의 제거가능 특이점인 것과 $(z - a)^k f|_{U - \{a\}}$의 제거가능 특이점인 것이 같고, (5)의 (ii)에 의해 $a$가 $f$의 극인 것과 $f|_{U - \{a\}}$의 극인 것이 같습니다. 따라서 두 함수의 집합 $A$가 같고 최소 원소도 같습니다. 둘째 문장도 고립 특이점의 (5)의 (iii)으로 같은 논법을 씁니다.

**(7)의 증명.** (1)에 의해 정칙함수 $g_1, g_2 : G \to \mathbb{C}$가 있어 $g_1(a) \ne 0$, $g_2(a) \ne 0$이고 $G - \{a\}$에서 $f(z) = g_1(z)/(z - a)^m$, $q(z) = g_2(z)/(z - a)^n$입니다. $G - \{a\}$는 열린집합이므로([[isolated-singularity|고립 특이점]]의 (1)) $fq$는 [[complex-derivative-rules|복소 미분의 법칙]]의 (2)에 의해 정칙함수이고, $g_1 g_2 : G \to \mathbb{C}$도 정칙이며 $(g_1 g_2)(a) = g_1(a) g_2(a) \ne 0$입니다. $z \in G - \{a\}$이면 [[power-of-a-complex-number|복소수의 거듭제곱]]의 (3)의 (i)에 의해 $(z - a)^m (z - a)^n = (z - a)^{m+n}$이므로
$$
\begin{aligned}
f(z) q(z) &= \frac{g_1(z) g_2(z)}{(z - a)^m (z - a)^n} \\
&= \frac{g_1(z) g_2(z)}{(z - a)^{m+n}}
\end{aligned}
$$
입니다. $m + n$은 자연수이므로 (1)에 의해 $a$는 $fq$의 위수 $m + n$인 극입니다.

**(8)의 증명.** $k = 0$이면 $(z - a)^0 f = f$이므로(고립 특이점의 (2)) 그대로입니다. $(z - a)^k f$는 고립 특이점의 (2)에 의해 정칙함수입니다. (1)의 $g$로 $G - \{a\}$에서 $f(z) = g(z)/(z - a)^m$이고, $m - k$는 자연수이며 복소수의 거듭제곱의 (3)의 (i)에 의해 $(z - a)^m = (z - a)^k (z - a)^{m-k}$입니다. $z \in G - \{a\}$이면 $(z - a)^k \ne 0$이므로
$$
\begin{aligned}
(z - a)^k f(z) &= \frac{(z - a)^k g(z)}{(z - a)^k (z - a)^{m-k}} \\
&= \frac{g(z)}{(z - a)^{m-k}}
\end{aligned}
$$
이고, $g(a) \ne 0$이므로 (1)에 의해 $a$는 $(z - a)^k f$의 위수 $m - k$인 극입니다.
:::

## 예시와 반례

:::example[$\exp(z)/z^3$의 극]
$G = \mathbb{C}$, $a = 0$으로 두고 $z \ne 0$에서 $f(z) = \exp(z)/z^3$로 정합시다. $\exp$는 정칙함수이고([[derivative-of-complex-exponential|복소 지수함수의 도함수]]의 (1)) $\exp(0) = 1 \ne 0$([[complex-exponential-function]]의 (3))이므로, $g = \exp$로 (1)을 쓰면 $0$은 $f$의 위수 $3$인 극입니다. (2)에 의해 $z f$와 $z^2 f$는 $0$을 제거가능 특이점으로 갖지 않고, $z^3 f$를 채운 함수는 $\exp$이며 $\lim_{z \to 0} z^3 f(z) = 1$입니다.
:::

:::example[$1/(\exp(z^2) - 1)$의 극]
$G = B(0, 1)$로 두고 $h(z) = \exp(z^2) - 1$로 정합시다. 먼저 $G$에서 $h$의 영점은 $0$뿐임을 봅니다. $h(z) = 0$이면 $\exp(z^2) = \exp(0)$이므로 [[complex-exponential-is-onto|복소 지수함수의 상]]의 (3)에 의해 어떤 정수 $k$에서 $z^2 = 2\pi i k$입니다. $k \ne 0$이면 $|z|^2 = |z^2| = 2\pi |k| \ge 2\pi > 6$인데([[trigonometric-values-and-pi-estimates|삼각함수의 값과 원주율의 어림]]의 (3)의 $3 < \pi$), $|z| < 1$이므로 $|z|^2 < 1$이어서 어긋납니다. 따라서 $z^2 = 0$이고 $z = 0$입니다.

연쇄법칙과 곱의 법칙([[complex-derivative-rules|복소 미분의 법칙]]의 (2), (5))으로 $h'(z) = 2z \exp(z^2)$, $h''(z) = 2\exp(z^2) + 4z^2 \exp(z^2)$이므로 $h(0) = 0$, $h'(0) = 0$, $h''(0) = 2 \ne 0$입니다. [[zeros-of-holomorphic-functions|정칙함수의 영점]]의 (3)의 (i)에 의해 (가)는 성립하지 않으므로 (나)가 성립하고, (3)의 (ii)에 의해 중복도는 $2$입니다. 위에서 본 것처럼 $G - \{0\}$에서 $h$는 $0$이 아니므로 (3)의 (i)에 의해 $0$은 $1/h$의 위수 $2$인 극입니다.
:::

:::counterexample[$(\exp(z) - 1)/z^3$의 위수]
$z \ne 0$에서 $f(z) = (\exp(z) - 1)/z^3$으로 정합시다. 분모에 $z^3$이 있지만 $0$은 $f$의 위수 $3$인 극이 아닙니다. $h(z) = \exp(z) - 1$은 $h(0) = 0$이므로 [[riemann-removable-singularity-theorem|리만 제거가능 특이점 정리]]의 (2)에 의해 $h(z) = z\,\varphi(z)$이고 $\varphi(0) = h'(0) = \exp(0) = 1$인 정칙함수 $\varphi : \mathbb{C} \to \mathbb{C}$가 있습니다. 그러면 $z \ne 0$에서 $f(z) = \varphi(z)/z^2$이고 $\varphi(0) \ne 0$이므로 (1)에 의해 $0$은 $f$의 위수 $2$인 극입니다. 분모의 지수가 아니라 분자를 $(z - a)$의 거듭제곱으로 정리한 뒤의 지수가 위수를 정합니다.
:::

## 확인 질문

:::check[$a$가 $f$의 위수 $m$인 극이고 $q$의 위수 $n$인 극이면 $fq$의 극 $a$의 위수는?]
$m + n$입니다. (7) 그대로입니다. (1)에 의해 $f = g_1/(z - a)^m$, $q = g_2/(z - a)^n$으로 쓰면 $fq = g_1 g_2/(z - a)^{m+n}$이고 $(g_1 g_2)(a) \ne 0$이기 때문입니다.
:::

:::check[$a$가 $f$의 위수 $2$인 극이면 $(z - a) f$에 대해 $a$는 무엇인가?]
단순극입니다. (8)에서 $m = 2$, $k = 1$로 두면 $a$는 $(z - a) f$의 위수 $2 - 1 = 1$인 극입니다.
:::
