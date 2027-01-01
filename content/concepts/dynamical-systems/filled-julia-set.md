---
title: z²+c 의 채워진 줄리아 집합
title_en: The Filled Julia Set of z²+c
aliases: [채워진 줄리아 집합, 채운 줄리아 집합, 이차다항식의 반복, filled Julia set, filled-in Julia set]
kind: definition
field: dynamical-systems
msc: ["37F10", "30D05"]
level: undergrad
summary: "복소수 z 에 z²+c 를 되풀이해 적용할 때 값이 유계로 남는 출발점 전체의 집합을 채워진 줄리아 집합이라 한다. 이 집합이 원판의 역상들의 감소열의 교집합이고, 공집합이 아닌 콤팩트 집합이며, 여집합이 연결임을 증명한다. c = 0 이면 닫힌 단위 원판이고 c = −2 이면 선분이다."
requires: [complex-number, complex-field, complex-conjugate, modulus-of-complex-number, power-of-a-complex-number, complex-plane-as-metric-space, interior-and-closure, compact-space, connected-space, zero-derivative-on-a-region, iterates-of-a-map, periodic-point-of-a-map, complex-derivative-rules, complex-triangle-inequality, bernoulli-inequality, archimedean-property, compact-subsets-of-complex-plane, nth-roots-of-complex-numbers, fundamental-theorem-of-algebra, addition-law-of-complex-exponential, complex-exponential-is-onto, derivative-of-complex-exponential, continuous-image-of-connected, maximum-modulus-principle, geometric-sequence-limit, mathematical-induction, continuity-of-complex-operations, square-root-exists, natural-logarithm, open-set-in-metric-space]
sources:
  - ref: milnor-one-complex-variable
    loc: "§17 The Filled Julia Set, 첫 문단과 Definition, 17.1 Lemma (PDF p.86, 절 안의 쪽 17-1); §5 Example 2: the Interval (PDF p.29, 절 안의 쪽 5-1); §3 의 Figure 1c (PDF p.18, 절 안의 쪽 3-3), Problem 3-5 (PDF p.21, 절 안의 쪽 3-6)"
    checked: original
    note: "출처는 차수가 2 이상인 다항함수 f 에 대하여 궤도가 유계인 점 전체의 집합을 filled Julia set 이라 하고 K(f)로 쓴다. 이 항목은 f 가 z²+c 인 경우이고 기호에 c 를 드러낸다. 17.1 은 K(f)가 콤팩트이고, 줄리아 집합의 여집합의 유계인 연결 성분을 모두 포함한다는 것을 최대 절댓값 원리로 보인다. (6)의 증명도 같은 원리를 쓰며, 연결 성분을 나누는 대신 여집합의 분리가 없다는 것을 바로 보인다. (7)의 c = −2 는 출처 §5 의 Example 2 이다. 출처는 두 증명을 적고, 이 항목은 w + 1/w 로 바꾸어 놓는 둘째 증명을 따른다. 예시 '$c = i$일 때 $0$의 궤도'의 함수는 출처의 Figure 1c 가 줄리아 집합을 그린 z²+i 이고, 참고 '$|c|$가 클 때 (1)의 조건'의 z²−6 은 Problem 3-5 의 함수이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
added: 2026-12-30
---

:::statement
복소수는 [[complex-number]], 체 $\mathbb{C}$의 연산과 함수 $\iota$, 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 켤레는 [[complex-conjugate]], 절댓값은 [[modulus-of-complex-number]], 거듭제곱은 [[power-of-a-complex-number]]의 것이다. $\mathbb{C}$의 거리와 위상, 열린 공 $B(a, r)$와 닫힌 공 $C(a, r)$는 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이고, 폐포 $\overline{A}$는 [[interior-and-closure|내부와 폐포]], 콤팩트 부분집합은 [[compact-space]], 연결 부분집합은 [[connected-space|연결공간]], 영역은 [[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]]의 것이다. 반복 $f^n$, 궤도와 고정점은 [[iterates-of-a-map|함수의 반복과 궤도]], 주기점은 [[periodic-point-of-a-map|주기점과 가장 작은 주기]]의 것이다. $f^n(z)$는 $f$를 $n$번 적용한 값이고, 값의 거듭제곱은 $f(z)^n$으로 쓴다.

**함수 $f_c$.** 복소수 $c$에 대하여 $f_c : \mathbb{C} \to \mathbb{C}$를 $f_c(z) = z^2 + c$로 정한다.

**채워진 줄리아 집합.** 복소수 $c$에 대하여
$$
\begin{aligned}
\mathrm{K}_c = \{z \in \mathbb{C} : {}&\text{실수 } M \text{이 있어 모든} \\
&\text{정수 } n \ge 0 \text{에서} \\
&|f_c^n(z)| \le M\}
\end{aligned}
$$
을 $f_c$의 **채워진 줄리아 집합**(filled Julia set)이라 한다. 곧 $f_c$에 의한 궤도가 유계인 점 전체의 집합이다.

다음이 성립한다. 아래에서 $c$는 복소수, $\rho$는 $2 < \rho$이고 $|c| < \rho$인 실수이며, $m$, $n$은 $0$ 이상인 정수이다.

1. (탈출) $z$가 $2 < |z|$이고 $|c| \le |z|$인 복소수이면 모든 $n$에서
   $$
   |f_c^n(z)| \ge (|z| - 1)^n\, |z|
   $$
   이다. 따라서 모든 실수 $M$에 대하여 정수 $N \ge 0$이 있어 $n \ge N$이면 $|f_c^n(z)| > M$이고, $z \notin \mathrm{K}_c$이다. 특히 $|z| \ge \rho$이면 모든 $n$에서 $|f_c^n(z)| \ge (\rho - 1)^n \rho$이다.
2. (원판의 역상) $D_m = \{z \in \mathbb{C} : |f_c^m(z)| < \rho\}$로 두자. $D_0 = B(0, \rho)$이다.
   - (i) $D_m$은 열린집합이고, $D_{m+1} = \{z \in \mathbb{C} : f_c(z) \in D_m\}$이며 $\overline{D_{m+1}} \subseteq D_m$이다.
   - (ii) $\mathrm{K}_c$는 모든 $D_m$의 교집합이고, 모든 $\overline{D_m}$의 교집합이다. 특히 $z \in \mathrm{K}_c$이면 모든 $n$에서 $|f_c^n(z)| < \rho$이다.
   - (iii) $\mathrm{K}_c$는 $\mathbb{C}$의 콤팩트 부분집합이다.
   - (iv) $z \notin \mathrm{K}_c$이면, 모든 실수 $M$에 대하여 정수 $N \ge 0$이 있어 $n \ge N$인 모든 $n$에서 $|f_c^n(z)| > M$이다.
3. (불변과 주기점)
   - (i) 복소수 $z$에 대하여 $z \in \mathrm{K}_c$인 것은 정확히 $f_c(z) \in \mathrm{K}_c$일 때이다. 또 $f_c(\mathrm{K}_c) = \mathrm{K}_c$이다.
   - (ii) $f_c$의 고정점이 있고, $f_c$의 모든 주기점은 $\mathrm{K}_c$의 원소이다. 따라서 $\mathrm{K}_c \ne \emptyset$이다.
4. (대칭) $z \in \mathrm{K}_c$이면 $-z \in \mathrm{K}_c$이다. 또 $z \in \mathrm{K}_c$인 것은 정확히 $\overline{z} \in \mathrm{K}_{\overline{c}}$일 때이다.
5. (작은 원판) $R = \dfrac{1 + \sqrt{1 + 4|c|}}{2}$로 두면 $\mathrm{K}_c \subseteq C(0, R)$이다.
6. (**여집합은 연결**) $\mathbb{C} - \mathrm{K}_c$는 영역이다. 곧 $\mathbb{C}$의 열린집합이고 연결 부분집합이다.
7. (두 예)
   - (i) $\mathrm{K}_0 = C(0, 1)$이다.
   - (ii) $\mathrm{K}_{-2} = \{\iota(t) : t \in \mathbb{R},\ -2 \le t \le 2\}$이다.
:::

:::english
Complex numbers, the operations of the field $\mathbb{C}$, the function $\iota$ and the convention of writing real numbers in place of complex numbers, conjugates, moduli and powers are those of the entries of those names. The metric and topology of $\mathbb{C}$, open balls $B(a, r)$ and closed balls $C(a, r)$ are those of the entry on the metric of the complex plane; closures $\overline{A}$, compact subsets, connected subsets and regions are those of the entries on interior and closure, compact spaces, connected spaces, and regions and functions with zero derivative. Iterates $f^n$, orbits and fixed points are those of the entry on iterates and orbits of a map, and periodic points those of the entry on periodic points and least periods. Here $f^n(z)$ is the value obtained by applying $f$ $n$ times, and powers of values are written $f(z)^n$.

**The function $f_c$.** For a complex number $c$, define $f_c : \mathbb{C} \to \mathbb{C}$ by $f_c(z) = z^2 + c$.

**The filled Julia set.** For a complex number $c$, the set
$$
\begin{aligned}
\mathrm{K}_c = \{z \in \mathbb{C} : {}&\text{there is a real } M \\
&\text{with } |f_c^n(z)| \le M \\
&\text{for all integers } n \ge 0\}
\end{aligned}
$$
is called the **filled Julia set** of $f_c$. That is, it is the set of all points whose orbit under $f_c$ is bounded.

The following hold. Below, $c$ is a complex number, $\rho$ is a real number with $2 < \rho$ and $|c| < \rho$, and $m$, $n$ are nonnegative integers.

1. (Escape) If $z$ is a complex number with $2 < |z|$ and $|c| \le |z|$, then for every $n$
   $$
   |f_c^n(z)| \ge (|z| - 1)^n\, |z|.
   $$
   Hence for every real $M$ there is an integer $N \ge 0$ such that $|f_c^n(z)| > M$ whenever $n \ge N$, and $z \notin \mathrm{K}_c$. In particular, if $|z| \ge \rho$, then $|f_c^n(z)| \ge (\rho - 1)^n \rho$ for every $n$.
2. (Preimages of a disk) Let $D_m = \{z \in \mathbb{C} : |f_c^m(z)| < \rho\}$. Then $D_0 = B(0, \rho)$.
   - (i) $D_m$ is open, $D_{m+1} = \{z \in \mathbb{C} : f_c(z) \in D_m\}$, and $\overline{D_{m+1}} \subseteq D_m$.
   - (ii) $\mathrm{K}_c$ is the intersection of all the $D_m$, and also the intersection of all the $\overline{D_m}$. In particular, if $z \in \mathrm{K}_c$, then $|f_c^n(z)| < \rho$ for every $n$.
   - (iii) $\mathrm{K}_c$ is a compact subset of $\mathbb{C}$.
   - (iv) If $z \notin \mathrm{K}_c$, then for every real $M$ there is an integer $N \ge 0$ such that $|f_c^n(z)| > M$ for every $n \ge N$.
3. (Invariance and periodic points)
   - (i) For a complex number $z$, $z \in \mathrm{K}_c$ exactly when $f_c(z) \in \mathrm{K}_c$. Also $f_c(\mathrm{K}_c) = \mathrm{K}_c$.
   - (ii) $f_c$ has a fixed point, and every periodic point of $f_c$ is an element of $\mathrm{K}_c$. Hence $\mathrm{K}_c \ne \emptyset$.
4. (Symmetry) If $z \in \mathrm{K}_c$, then $-z \in \mathrm{K}_c$. Also $z \in \mathrm{K}_c$ exactly when $\overline{z} \in \mathrm{K}_{\overline{c}}$.
5. (A small disk) If $R = \dfrac{1 + \sqrt{1 + 4|c|}}{2}$, then $\mathrm{K}_c \subseteq C(0, R)$.
6. (**The complement is connected**) $\mathbb{C} - \mathrm{K}_c$ is a region. That is, it is an open and connected subset of $\mathbb{C}$.
7. (Two examples)
   - (i) $\mathrm{K}_0 = C(0, 1)$.
   - (ii) $\mathrm{K}_{-2} = \{\iota(t) : t \in \mathbb{R},\ -2 \le t \le 2\}$.
:::

## 직관

$|z|$가 아주 크면 $z^2 + c$에서 $c$는 거의 보이지 않고 절댓값은 제곱이 됩니다. 그래서 어떤 원 밖으로 한 번 나간 점은 다시 돌아오지 못하고 끝없이 멀어집니다. (1)은 그 "어떤 원"의 반지름을 $2$와 $|c|$ 가운데 큰 것으로 잡을 수 있다고 말합니다.

돌아올 수 없는 원이 있으므로, 유계로 남는 점은 매번 원판 $B(0, \rho)$ 안에 있는 점과 같습니다. 한 번 적용한 뒤에도 안에 있는 점, 두 번 적용한 뒤에도 안에 있는 점으로 조건을 더할 때마다 집합은 줄어듭니다. (2)는 이렇게 깎아 나간 $D_0$, $D_1$, $D_2, \dots$의 교집합이 바로 $\mathrm{K}_c$라는 말입니다. 컴퓨터로 그림을 그릴 때도 점마다 정해 둔 횟수만큼 반복해 보고 원 밖으로 나갔는지를 봅니다.

(6)은 $\mathrm{K}_c$가 "채워져" 있다는 말로 읽을 수 있습니다. 여집합이 연결이라는 것은 $\mathrm{K}_c$의 안쪽에 바깥과 끊어진 빈 구멍이 없다는 뜻입니다. 구멍이 있다면 그 테두리에서는 모든 $|f_c^n|$이 $\rho$보다 작은데 구멍 안에서는 아주 커지는 $n$이 있어야 하고, 이것을 최대 절댓값 원리가 막습니다.

(7)의 두 집합은 식으로 간단히 적을 수 있는 경우입니다. 컴퓨터로 그려 보면 $c = -1$이나 $c = i$에서는 경계가 아주 복잡한 집합이 나타납니다. 그 경계가 [[julia-set|줄리아 집합]]입니다.

:::figure{name="filled-julia-set" alt="c = −1의 채워진 줄리아 집합이 주황으로 칠해져 있고, 그것을 둘러싼 집합 D₀, D₁, D₂, D₃이 안으로 갈수록 짙은 파랑으로 겹쳐 있다. 반지름이 약 1.618인 점선 원이 주황 집합을 둘러싼다."}
$m$을 늘리면 (2)의 $D_m$이 줄어들며 $\mathrm{K}_c$로 다가가고, $c$를 바꾸면 $\mathrm{K}_c$의 모양이 바뀝니다. 점선은 (5)의 원 $|z| = R$입니다. 주황은 점마다 $200$번까지 반복해서 어림한 그림입니다. 가는 부분이 보이도록 집합에 아주 가까운 점도 칠했습니다.
:::

## 성질의 증명

$f_c$를 $f$로 쓴다. $f$와 모든 $f^n$은 복소 다항함수이므로 정칙함수이고 연속이다([[complex-derivative-rules|복소 미분의 법칙]]의 (4), (5)와 [[iterates-of-a-map|함수의 반복과 궤도]]의 (3)). 부등식에는 [[complex-triangle-inequality|복소수의 삼각부등식]]의 (2), (4)와 [[modulus-of-complex-number]]의 (3)을 쓴다.

:::proof
**1의 증명.** $2 < |z|$이고 $|c| \le |z|$이면
$$
\begin{aligned}
|f(z)| &\ge |z|^2 - |c| \\
&\ge |z|^2 - |z| \\
&= (|z| - 1)\,|z|
\end{aligned}
$$
이다. $|z| - 1 > 1$이므로 특히 $|f(z)| \ge |z|$이다. 따라서 $f(z)$도 $2 < |f(z)|$와 $|c| \le |f(z)|$를 만족하고, 귀납법으로 모든 $n$에서 $|f^n(z)| \ge |z|$이며 $2 < |f^n(z)|$, $|c| \le |f^n(z)|$이다. 위 부등식을 $f^n(z)$에 쓰면
$$
\begin{aligned}
|f^{n+1}(z)| &\ge (|f^n(z)| - 1)\,|f^n(z)| \\
&\ge (|z| - 1)\,|f^n(z)|
\end{aligned}
$$
이다. $n = 0$에서 주어진 부등식은 $|z| \ge |z|$이므로 귀납법으로 모든 $n$에서 $|f^n(z)| \ge (|z| - 1)^n |z|$이다.

$h = |z| - 2 > 0$으로 두면 [[bernoulli-inequality|베르누이 부등식]]에 의해 $(|z| - 1)^n = (1 + h)^n \ge 1 + nh$이다($n = 0$이면 양쪽이 $1$이다). [[archimedean-property|아르키메데스 성질]]에 의해 $1 + Nh > |M|$인 자연수 $N$이 있고, $n \ge N$이면 $|f^n(z)| \ge 1 + nh > M$이다. $M$은 아무 실수이므로 $z$의 궤도는 유계가 아니다. $|z| \ge \rho$이면 $2 < |z|$이고 $|c| < |z|$이므로 앞의 부등식이 성립하고, $(|z| - 1)^n|z| \ge (\rho - 1)^n\rho$이다.

**2의 증명.** (i) $z$에서의 값이 $|f^m(z)|$인 함수는 연속이므로 $D_m$은 열린집합이다. $f^{m+1}(z) = f^m(f(z))$이므로 $z \in D_{m+1}$인 것은 정확히 $f(z) \in D_m$일 때이다. 집합 $\{z : |f^{m+1}(z)| \le \rho\}$는 닫힌집합이고 $D_{m+1}$을 포함하므로 $\overline{D_{m+1}}$을 포함한다. 그런데 $|f^m(z)| \ge \rho$이면 (1)을 $f^m(z)$와 $n = 1$에 써서 $|f^{m+1}(z)| \ge (\rho - 1)\rho > \rho$이다. 따라서 $z \in \overline{D_{m+1}}$이면 $|f^m(z)| < \rho$, 곧 $z \in D_m$이다.

(ii) $z$가 모든 $D_m$의 원소이면 모든 $n$에서 $|f^n(z)| < \rho$이므로 $z \in \mathrm{K}_c$이다. 거꾸로 $z \notin D_m$인 $m$이 있으면 $|f^m(z)| \ge \rho$이고, (1)에 의해 $f^m(z)$의 궤도는 유계가 아니다. $f^n(f^m(z)) = f^{m+n}(z)$이므로 $z$의 궤도도 유계가 아니고 $z \notin \mathrm{K}_c$이다. 그러므로 $\mathrm{K}_c$는 모든 $D_m$의 교집합이다. $D_m \subseteq \overline{D_m}$이고 $\overline{D_{m+1}} \subseteq D_m$이므로 모든 $\overline{D_m}$의 교집합도 같은 집합이다.

(iii) (ii)에 의해 $\mathrm{K}_c$는 닫힌집합들의 교집합이므로 닫힌집합이고, $\mathrm{K}_c \subseteq D_0 = B(0, \rho)$이므로 유계이다. [[compact-subsets-of-complex-plane|복소평면의 콤팩트 집합]]의 (1)에 의해 콤팩트이다.

(iv) $z \notin \mathrm{K}_c$이면 (ii)에 의해 $|f^m(z)| \ge \rho$인 $m$이 있다. (1)을 $f^m(z)$에 쓰면 $n' \ge N'$인 모든 $n'$에서 $|f^{m+n'}(z)| > M$인 $N'$이 있고, $N = m + N'$으로 두면 된다.

**3의 증명.** (i) $n \ge 1$에서 $f^n(z) = f^{n-1}(f(z))$이므로, $z$의 궤도와 $f(z)$의 궤도는 점 $z$를 원소로 갖는지에서만 다를 수 있다. 그러므로 하나가 유계인 것은 정확히 다른 하나가 유계일 때이다. 이것으로 첫 문장과 $f(\mathrm{K}_c) \subseteq \mathrm{K}_c$를 얻는다. $w \in \mathrm{K}_c$이면 [[nth-roots-of-complex-numbers|복소수의 n제곱근]]의 (3)에 의해 $z^2 = w - c$인 $z$가 있고 $f(z) = w$이다. 첫 문장에 의해 $z \in \mathrm{K}_c$이므로 $w \in f(\mathrm{K}_c)$이다.

(ii) $z$에서의 값이 $z^2 - z + c$인 함수는 상수함수가 아닌 복소 다항함수이므로 [[fundamental-theorem-of-algebra|대수학의 기본정리]]의 (1)에 의해 근 $z_0$을 갖고, $f(z_0) = z_0$이다. $p$가 주기점이면 $p$의 궤도는 유한집합이고([[periodic-point-of-a-map|주기점과 가장 작은 주기]]의 (2)) 따라서 유계이다.

**4의 증명.** $f(-z) = f(z)$이므로 (3)의 (i)을 두 번 쓰면 첫 문장을 얻는다. [[complex-conjugate]]의 (2)에 의해 $\overline{f_c(z)} = f_{\overline{c}}(\overline{z})$이고, 귀납법으로 $\overline{f_c^n(z)} = f_{\overline{c}}^n(\overline{z})$이다. 켤레는 절댓값을 바꾸지 않으므로 둘째 문장이 성립한다.

**5의 증명.** $R$은 $R^2 = R + |c|$를 만족하고 $R \ge 1$이다. $|z| > R$이면
$$
\begin{aligned}
&|f(z)| - R \\
&\quad \ge |z|^2 - |c| - R \\
&\quad = |z|^2 - R^2 \\
&\quad = (|z| - R)(|z| + R) \\
&\quad \ge 2(|z| - R)
\end{aligned}
$$
이다. 특히 $|f(z)| > R$이다. 귀납법으로 모든 $n$에서 $|f^n(z)| - R \ge 2^n(|z| - R)$이고, 오른쪽은 $n$이 커질 때 유계가 아니므로 $z \notin \mathrm{K}_c$이다.

**6의 증명.** $\mathrm{K}_c$가 닫힌집합이므로 $\mathbb{C} - \mathrm{K}_c$는 열린집합이다. 이것이 연결이 아니라고 하자. 그러면 $\mathbb{C} - \mathrm{K}_c$의 분리 $(U, V)$가 있고, $\mathbb{C} - \mathrm{K}_c$가 열린집합이므로 $U$와 $V$는 $\mathbb{C}$의 열린집합이다.

(가) *둘 가운데 하나는 $B(0, \rho)$의 부분집합이다.* $E = \{z \in \mathbb{C} : |z| \ge \rho\}$는 (1)에 의해 $\mathbb{C} - \mathrm{K}_c$의 부분집합이다. $H = \{w \in \mathbb{C} : \operatorname{Re} w \ge \ln \rho\}$의 두 점을 잇는 선분은 $H$의 부분집합이므로 $H$는 연결 부분집합이다([[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]]의 (1)의 (i)). $|\exp(w)| = \exp(\operatorname{Re} w)$이고([[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (6)) $0$이 아닌 모든 복소수는 $\exp$의 값이므로([[complex-exponential-is-onto|복소 지수함수의 상]]의 (1)) $\exp(H) = E$이다. $\exp$는 연속이므로([[derivative-of-complex-exponential|복소 지수함수의 도함수]]의 (1)) [[continuous-image-of-connected|연결공간의 연속 상]]의 (2)에 의해 $E$는 연결 부분집합이다. [[connected-space|연결공간]]의 (4)의 (i)에 의해 $E \subseteq U$이거나 $E \subseteq V$이다. 이름을 바꾸어 $E \subseteq V$라 하자. 그러면 $U \subseteq B(0, \rho)$이다.

(나) *모순.* $U \ne \emptyset$이므로 $p \in U$를 잡는다. $p \notin \mathrm{K}_c$이므로 (2)의 (iv)에 의해 $|f^n(p)| > \rho$인 $n$이 있다. $\overline{U}$는 $C(0, \rho)$에 포함되는 닫힌집합이므로 콤팩트이고, [[compact-subsets-of-complex-plane|복소평면의 콤팩트 집합]]의 (4)의 (ii)에 의해 $\overline{U}$의 모든 $z$에서 $|f^n(z)| \le |f^n(q)|$인 $q \in \overline{U}$가 있다. 특히 $|f^n(q)| \ge |f^n(p)| > \rho$이므로 (2)의 (ii)에 의해 $q \notin \mathrm{K}_c$이다. $V$는 $U$와 만나지 않는 열린집합이므로 $\overline{U}$와도 만나지 않고, $q \notin V$이다. 따라서 $q \in U$이다.

$U$가 열린집합이므로 $B(q, \delta) \subseteq U$인 $\delta > 0$이 있고, $B(q, \delta)$의 모든 $z$에서 $|f^n(z)| \le |f^n(q)|$이다. $\mathbb{C}$는 영역이고 $f^n$은 $\mathbb{C}$ 위의 정칙함수이므로 [[maximum-modulus-principle|최대 절댓값 원리]]의 (1)에 의해 $f^n$은 상수함수이다. 그런데 (3)의 (ii)의 고정점 $z_0$에서 $|f^n(z_0)| < \rho < |f^n(p)|$이므로 모순이다.

**7의 증명.** (i) 귀납법으로 $f_0^n(z) = z^{2^n}$이고 $|f_0^n(z)| = |z|^{2^n}$이다. $|z| \le 1$이면 이 값은 $1$ 이하이고, $|z| > 1$이면 $|z|^{2^n} \ge |z|^n$이므로 유계가 아니다([[geometric-sequence-limit|등비수열의 극한]]의 (3)).

(ii) $0$이 아닌 복소수 $w$에 대하여 $q(w) = w + w^{-1}$로 두자. $q(w)^2 - 2 = w^2 + w^{-2} = q(w^2)$, 곧 $f_{-2}(q(w)) = q(w^2)$이므로 귀납법으로
$$
f_{-2}^n(q(w)) = q\bigl(w^{2^n}\bigr)
$$
이다. $z$를 복소수라 하자. [[fundamental-theorem-of-algebra|대수학의 기본정리]]의 (1)에 의해 $w^2 - zw + 1 = 0$인 $w$가 있고, $w = 0$은 이 식을 만족하지 않으므로 $w \ne 0$이고 $z = q(w)$이다. $q(w) = q(w^{-1})$이므로 $|w| \ge 1$이라 해도 된다.

$|w| > 1$이면 $|f_{-2}^n(z)| \ge |w|^{2^n} - 1$이고, 오른쪽은 (i)에서와 같이 유계가 아니므로 $z \notin \mathrm{K}_{-2}$이다. $|w| = 1$이면 $|f_{-2}^n(z)| \le 2$이므로 $z \in \mathrm{K}_{-2}$이고, $w^{-1} = \overline{w}$이므로 $z = w + \overline{w} = 2\operatorname{Re} w$는 $-2$ 이상 $2$ 이하인 실수이다([[complex-conjugate]]의 (3)). 거꾸로 $-2 \le t \le 2$인 실수 $t$에 대하여 $w = \frac t2 + i\sqrt{1 - \frac{t^2}{4}}$로 두면 $|w| = 1$이고 $q(w) = 2 \operatorname{Re} w = t$이므로 $t \in \mathrm{K}_{-2}$이다.
:::

## 예시와 반례

:::example[$c = -1$일 때 몇 점의 궤도]
$f_{-1}(z) = z^2 - 1$입니다. $f_{-1}(0) = -1$이고 $f_{-1}(-1) = 0$이므로 $0$과 $-1$은 주기 $2$인 점이고 $\mathrm{K}_{-1}$의 원소입니다. $1$은 $0$으로 옮겨지므로 $\mathrm{K}_{-1}$의 원소입니다.

$2$는 $3$, $8$, $63$으로 커집니다. $3$에서 (1)을 쓸 수 있으므로 $2 \notin \mathrm{K}_{-1}$입니다. $i$는 $-2$를 거쳐 $3$으로 가므로 $i \notin \mathrm{K}_{-1}$입니다. (5)의 반지름은 $R = \frac{1 + \sqrt5}{2}$이고, 이 수는 $R^2 - 1 = R$인 고정점이므로 $\mathrm{K}_{-1}$의 원소입니다. 이 경우 $C(0, R)$보다 작은 닫힌 원판 $C(0, r)$는 $\mathrm{K}_{-1}$을 포함하지 않습니다.
:::

:::example[$c = i$일 때 $0$의 궤도]
$f_i(z) = z^2 + i$에서 $0$은 $i$로, $i$는 $-1 + i$로 옮겨집니다. $(-1 + i)^2 = -2i$이므로 $-1 + i$는 $-i$로, $-i$는 다시 $-1 + i$로 옮겨집니다. 그래서 $-1 + i$와 $-i$는 주기 $2$인 점이고, $0$은 주기점이 아니지만 궤도가 유한집합이므로 $\mathrm{K}_i$의 원소입니다.
:::

:::counterexample[원판 $C(0, 2)$ 안에 있지만 탈출하는 점]
$2$보다 절댓값이 크지 않다고 해서 $\mathrm{K}_c$의 원소인 것은 아닙니다. $c = 1$이면 $0$의 궤도는 $0$, $1$, $2$, $5$, $26$으로 커지고, $5$에서 (1)을 쓰면 $0 \notin \mathrm{K}_1$입니다. $\mathrm{K}_1$은 공집합이 아니면서 $0$을 원소로 갖지 않습니다. $z^2 - z + 1 = 0$의 두 근 $\frac{1 \pm \sqrt3\, i}{2}$는 $f_1$의 고정점이므로 $\mathrm{K}_1$의 원소입니다.
:::

:::remark[$|c|$가 클 때 (1)의 조건]
(1)에서 $|c| \le |z|$를 뺄 수 없습니다. $c = -6$이면 $3$은 $f_{-6}(3) = 3$인 고정점이므로 $2 < |3|$이지만 $\mathrm{K}_{-6}$의 원소입니다. 이때 (5)의 반지름은 $R = \frac{1 + 5}{2} = 3$입니다.
:::

## 확인 질문

:::check[$\rho$를 바꾸면 $\mathrm{K}_c$가 달라지는가?]
(2)의 집합 $D_m$은 $\rho$를 어떻게 잡는지에 따라 달라집니다. 그 교집합도 달라질까요?

---

달라지지 않습니다. $\mathrm{K}_c$는 $\rho$를 쓰지 않고 궤도가 유계라는 말로 정했고, (2)의 (ii)는 조건을 만족하는 모든 $\rho$에서 교집합이 이 집합이라고 말합니다. $c = 0$이고 $\rho = 3$이면 $D_m = \{z : |z| < 3^{1/2^m}\}$이고 $\rho = 4$이면 $D_m = \{z : |z| < 4^{1/2^m}\}$이지만, 두 경우 모두 교집합은 $C(0, 1)$입니다.
:::

:::check[닫힌집합들의 교집합이 아니라면]
$\mathrm{K}_c$는 열린집합 $D_m$들의 교집합입니다. 열린집합을 무한히 많이 교집합하면 닫힌집합이 아닐 수도 있는데, $\mathrm{K}_c$가 닫힌집합인 까닭은 무엇일까요?

---

$\overline{D_{m+1}} \subseteq D_m$이기 때문입니다. 이 포함 관계 때문에 $D_m$들의 교집합과 닫힌집합 $\overline{D_m}$들의 교집합이 같습니다. 이 포함 관계가 없는 예로, $m \ge 0$에서 $E_m = B(0, 1)$로 두면 감소하는 열린집합의 열이지만 교집합 $B(0, 1)$은 닫힌집합이 아닙니다.
:::
