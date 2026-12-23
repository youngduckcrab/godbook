---
title: 텐트 사상의 혼돈과 로지스틱 사상
title_en: The Tent Map Is Chaotic, and So Is the Logistic Map with Parameter Four
aliases: [텐트 사상의 혼돈, 로지스틱 사상의 혼돈, 매개수 4의 로지스틱 사상, tent map, full tent map, chaotic logistic map, logistic map with parameter four]
kind: theorem
field: dynamical-systems
msc: ["37E05", "37B05", "37C15"]
level: undergrad
summary: 구간 [0, 1] 위의 기울기 2 인 텐트 사상이 데바니의 뜻으로 혼돈임을 증명한다. n번 반복은 길이 1/2ⁿ 인 조각마다 [0, 1] 전체로 일차식으로 펼쳐지므로, 아무리 작은 열린집합도 몇 걸음 뒤에 구간 전체를 덮는다. 사인의 제곱으로 정한 위상 켤레가 이 성질을 매개수가 4 인 로지스틱 사상으로 옮기고, 그 주기점을 사인 값으로 적게 해 준다.
requires: [set, function, function-composition, image-and-preimage, injective-surjective-bijective, interval, absolute-value, finite-set, maximum-of-finite-set, archimedean-property, power-of-a-real-number, derivative-and-monotonicity, continuous-function, continuity-of-sum-and-product, composition-of-continuous-functions, inverse-of-strictly-monotone-function, cosine-and-sine, definition-of-pi, trigonometric-addition-formulas, derivatives-of-cosine-and-sine, inverse-cosine, trigonometric-values-and-pi-estimates, metric-space-examples, topology-examples, metric-subspace-topology, continuity-agrees-with-analysis, homeomorphism, closure-by-neighborhoods, iterates-of-a-map, periodic-point-of-a-map, logistic-map, truncated-tent-maps, topological-conjugacy, topological-transitivity, transitivity-implies-dense-orbit, devaney-chaos]
proof: full
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "11.3절 On the definition of chaos, (11.12)–(11.14) (pp.297–298), Problem 11.4 (p.298); 11.2절 Sarkovskii's theorem, (11.7) (p.295)"
    checked: original
    note: "(1), (2)와 그 증명의 길은 출처의 것이다. 출처는 T₂ⁿ 의 식 (11.14)를 'not hard to verify' 라고만 적고, 길이 2⁻ⁿ 인 구간마다 T₂ⁿ(x) = x 의 해가 하나 있다는 것에서 주기점의 조밀을, 작은 공이 그런 구간을 포함한다는 것에서 추이성을 얻는다. 민감성을 직접 보이는 것은 출처에서 연습('exercise')이고, 이 항목은 (2)의 마지막 문장으로 싣는다. (3)은 Problem 11.4 이다. 출처는 켤레 φ(x) = sin(πx/2)² 을 주고 위상동형사상이라는 것과 등식을 증명하라고 묻는다. 이 항목은 h(x) = (1 − cos(πx))/2 로 고쳐 써서 단조와 전단사를 코사인의 것으로 얻는다. (4)의 개수 2ⁿ 은 출처가 구간마다 해가 하나라고 한 것에서 나온다. 출처 p.295 는 μ = 4 인 로지스틱 사상의 주기 3 인 궤도가 둘이라고 컴퓨터 대수 계산의 결과로 적고 하나를 cos(π/9) 로 쓴다(11.7). 그것은 (4)의 분모가 9 인 집합이다."
  - ref: ruette-chaos-on-the-interval
    loc: "2.1.2소절, Example 2.13 (pp.15–16); 2.2절, Definition 2.26 (p.21); 7.1절, Proposition 7.2 (p.175)"
    checked: original
    note: "출처는 기울기의 절댓값이 정수 p ≥ 2 인 사상 T_p 를 정하고 p = 2 인 것을 tent map 이라 부른다. 두 점 이상인 모든 구간 J 에 대하여 어떤 번호부터 모든 k 에서 T_p^k(J) = [0, 1] 임을 보인다. (2)의 첫 문장은 이것의 p = 2 인 경우를 열린집합으로 적은 것이다. 출처는 임계점의 상을 따라가고, 이 항목은 (1)의 조각을 쓴다. 이 성질을 출처는 'locally eventually onto' 라 부른다(Definition 2.26). Proposition 7.2 에 의하면 구간 사상이 혼돈인지는 추이성만으로 정해진다. 이 항목은 주기점의 조밀을 (1)에서 직접 얻는다."
  - ref: dionne-numerical-analysis
    loc: "부록 Chaos, discrete_dyn.tex:741–745"
    checked: original
    note: "출처는 μ ≥ 4 인 로지스틱 사상이 [0, 1] 에 끝까지 머무는 점의 집합 위에서 혼돈이고 조밀한 궤도를 갖는다고 증명 없이 적는다. (3)의 마지막 문장은 μ = 4 인 경우이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
반복 $f^n$은 [[iterates-of-a-map|함수의 반복과 궤도]], 주기 $n$인 점은 [[periodic-point-of-a-map|주기점과 가장 작은 주기]], 위상 켤레는 [[topological-conjugacy|위상 켤레]], 혼돈과 민감 상수는 [[devaney-chaos|데바니의 혼돈과 초깃값에 대한 민감성]]의 것이다. $[0, 1]$에는 보통 거리의 부분공간 거리를 준다. 아래에서
$$
T = \operatorname{tent}_2 : [0, 1] \to [0, 1]
$$
은 [[truncated-tent-maps|텐트 사상]]이고, $G = \operatorname{lgs}_4 : [0, 1] \to [0, 1]$은 [[logistic-map|로지스틱 사상]]이다. 곧 $x \le \frac12$이면 $T(x) = 2x$, $x \ge \frac12$이면 $T(x) = 2 - 2x$이고, $G(x) = 4x(1 - x)$이다. $0 \le k \le 2^n - 1$인 정수 $n \ge 0$과 $k$에 대하여
$$
I_{n,k} = \left[\frac{k}{2^n},\ \frac{k + 1}{2^n}\right]
$$
로 둔다.

1. (조각마다 펼치기) $T^n$을 $I_{n,k}$로 제한한 것은 $I_{n,k}$에서 $[0, 1]$로의 전단사이고, $k$가 짝수이면 순증가, 홀수이면 순감소이다. $x, y \in I_{n,k}$이면 $|T^n(x) - T^n(y)| = 2^n|x - y|$이다. $n \ge 1$이면 $I_{n,k}$에 $T^n(x) = x$인 $x$가 정확히 하나 있다.
2. ($T$는 혼돈이다) $O$가 $[0, 1]$의 공집합이 아닌 열린집합이면, 정수 $n \ge 0$이 있어 $m \ge n$인 모든 정수 $m$에서 $T^m(O) = [0, 1]$이다. $T$는 데바니의 뜻으로 혼돈이고, $0 < \delta < \frac12$인 모든 실수 $\delta$가 $T$의 민감 상수이다.
3. (사인으로 옮기기) $x \in [0, 1]$에 대하여
   $$
   h(x) = \Bigl(\sin \frac{\pi x}{2}\Bigr)^2
   $$
   으로 정한 $h : [0, 1] \to [0, 1]$은 순증가하는 위상동형사상이고 $T$를 $G$로 옮기는 위상 켤레이다. 곧 $h \circ T = G \circ h$이다. 따라서 $G = \operatorname{lgs}_4$는 데바니의 뜻으로 혼돈이다.
4. ($G$의 주기점) $n$이 자연수이면 $G^n(x) = x$인 $x \in [0, 1]$은 정확히 $2^n$개이고, 그것은 다음 수들이다.
   $$
   \begin{gathered}
   \Bigl(\sin \frac{k\pi}{2^n - 1}\Bigr)^2 \\
   (0 \le k \le 2^{n-1} - 1), \\
   \Bigl(\sin \frac{k\pi}{2^n + 1}\Bigr)^2 \\
   (1 \le k \le 2^{n-1})
   \end{gathered}
   $$
   모든 자연수 $n$에 대하여 $G$는 주기 $n$인 점을 갖는다. $G$의 주기 $3$인 주기 궤도는 정확히 둘이고, 그것은 다음 두 집합이다.
   $$
   \begin{gathered}
   \bigl\{(\sin \tfrac{\pi}{7})^2, (\sin \tfrac{2\pi}{7})^2, (\sin \tfrac{3\pi}{7})^2\bigr\}, \\
   \bigl\{(\sin \tfrac{\pi}{9})^2, (\sin \tfrac{2\pi}{9})^2, (\sin \tfrac{4\pi}{9})^2\bigr\}
   \end{gathered}
   $$
:::

:::english
The iterates $f^n$ are as in the entry on iterates and orbits of a map, points of period $n$ as in the entry on periodic points and least periods, topological conjugacy as in the entry of that name, and chaos and sensitivity constants as in the entry on Devaney chaos. The interval $[0, 1]$ carries the subspace metric of the usual metric. Let
$$
T = \operatorname{tent}_2 : [0, 1] \to [0, 1]
$$
be the tent map and $G = \operatorname{lgs}_4 : [0, 1] \to [0, 1]$ the logistic map. That is, $T(x) = 2x$ if $x \le \frac12$ and $T(x) = 2 - 2x$ if $x \ge \frac12$, while $G(x) = 4x(1 - x)$. For integers $n \ge 0$ and $k$ with $0 \le k \le 2^n - 1$ put
$$
I_{n,k} = \left[\frac{k}{2^n},\ \frac{k + 1}{2^n}\right].
$$

1. (Unfolding on each piece) The restriction of $T^n$ to $I_{n,k}$ is a bijection of $I_{n,k}$ onto $[0, 1]$, strictly increasing if $k$ is even and strictly decreasing if $k$ is odd. If $x, y \in I_{n,k}$, then $|T^n(x) - T^n(y)| = 2^n|x - y|$. If $n \ge 1$, there is exactly one $x \in I_{n,k}$ with $T^n(x) = x$.
2. ($T$ is chaotic) If $O$ is a nonempty open subset of $[0, 1]$, there is an integer $n \ge 0$ such that $T^m(O) = [0, 1]$ for every integer $m \ge n$. The map $T$ is chaotic in the sense of Devaney, and every real $\delta$ with $0 < \delta < \frac12$ is a sensitivity constant for $T$.
3. (Transport by the sine) The function $h : [0, 1] \to [0, 1]$ given by
   $$
   h(x) = \Bigl(\sin \frac{\pi x}{2}\Bigr)^2
   $$
   is a strictly increasing homeomorphism and a topological conjugacy carrying $T$ to $G$; that is, $h \circ T = G \circ h$. Hence $G = \operatorname{lgs}_4$ is chaotic in the sense of Devaney.
4. (Periodic points of $G$) For a natural number $n$ there are exactly $2^n$ points $x \in [0, 1]$ with $G^n(x) = x$, namely the numbers
   $$
   \begin{gathered}
   \Bigl(\sin \frac{k\pi}{2^n - 1}\Bigr)^2 \\
   (0 \le k \le 2^{n-1} - 1), \\
   \Bigl(\sin \frac{k\pi}{2^n + 1}\Bigr)^2 \\
   (1 \le k \le 2^{n-1}).
   \end{gathered}
   $$
   For every natural number $n$ the map $G$ has a point of period $n$. There are exactly two periodic orbits of $G$ of period $3$, namely the two sets
   $$
   \begin{gathered}
   \bigl\{(\sin \tfrac{\pi}{7})^2, (\sin \tfrac{2\pi}{7})^2, (\sin \tfrac{3\pi}{7})^2\bigr\}, \\
   \bigl\{(\sin \tfrac{\pi}{9})^2, (\sin \tfrac{2\pi}{9})^2, (\sin \tfrac{4\pi}{9})^2\bigr\}.
   \end{gathered}
   $$
:::

## 직관

텐트 사상이 하는 일은 반죽을 늘여 접는 것과 같습니다. 길이 $1$인 끈을 두 배로 늘인 다음 가운데를 접어 다시 길이 $1$의 자리에 포갭니다. 한 번 하면 왼쪽 절반과 오른쪽 절반이 저마다 온 자리를 덮습니다. 두 번 하면 네 토막이, $n$번 하면 $2^n$토막이 저마다 온 자리를 덮습니다. (1)은 이 말을 식으로 적은 것입니다.

그러면 섞이는 것은 거의 저절로 보입니다. 아무리 짧은 구간을 집어도 그 안에 길이 $\frac{1}{2^n}$인 토막이 하나는 통째로 들어 있을 만큼 $n$을 키울 수 있고, 그 토막은 $n$걸음 뒤에 온 구간이 됩니다. 토막의 그래프는 바닥에서 천장까지 또는 천장에서 바닥까지 곧게 이어지므로 대각선과 꼭 한 번 만납니다. 그 만나는 점이 주기점입니다. 토막마다 하나씩 있으니 주기점은 어디에나 빽빽합니다.

로지스틱 사상 $4x(1 - x)$의 그래프는 꺾인 직선이 아니라 포물선이라 반복의 식을 바로 적기 어렵습니다. 그런데 $x = (\sin\theta)^2$으로 두면
$$
4(\sin\theta)^2(\cos\theta)^2 = \bigl(\sin(2\theta)\bigr)^2
$$
이 되어, 하는 일이 각을 두 배로 하는 것뿐입니다. 사인의 제곱은 각 $2\theta$와 $\pi - 2\theta$를 구별하지 못하므로 각을 $0$과 $\frac{\pi}{2}$ 사이로 접어 놓을 수 있고, 두 배로 늘여 접는 것이 바로 텐트 사상입니다. $h$는 이 각의 눈금을 $x$의 눈금으로 바꾸는 자입니다.

눈금을 바꾸면 거리는 달라집니다. $T$는 토막 위에서 거리를 정확히 두 배씩 늘이지만, $G$는 $\frac12$ 가까이에서는 두 점을 오히려 가깝게 만듭니다. 그래서 $G$의 혼돈을 거리로 직접 따지는 것은 번거롭습니다. 추이성과 주기점의 조밀은 눈금을 바꾸어도 남는 성질이라, $T$에서 증명한 것을 그대로 가져올 수 있습니다.

## 증명

:::idea
(1)은 $T^n$의 식을 조각마다 읽은 것이다. (2)에서는 열린집합 안에 조각 $I_{n,k}$ 하나를 넣는다. (3)은 배각 공식으로 $h(x) = \frac12\bigl(1 - \cos(\pi x)\bigr)$로 고쳐, 전단사와 단조를 코사인에서 얻는다. (4)는 $T^n(x) = x$의 해를 $h$로 옮긴 것이다.
:::

:::hint
$x$가 열린집합 $O$의 점이고 $\frac{1}{2^n}$이 충분히 작으면, $x$가 드는 조각 $I_{n,k}$는 통째로 $O$ 안에 있다. 이 조각의 상은 무엇인가?
:::

:::hint
$h(T(x)) = G(h(x))$를 $x \ge \frac12$에서 볼 때는 $\sin(\pi - \theta) = \sin\theta$를 쓴다.
:::

:::proof
"텐트 ($k$)", "켤레 ($k$)", "아크코사인 ($k$)"는 각각 [[truncated-tent-maps|텐트 사상]], [[topological-conjugacy|위상 켤레]], [[inverse-cosine|아크코사인]]의 번호이다.

**1의 증명.** $x \in I_{n,k}$인 것은 정확히 $k \le 2^n x \le k + 1$일 때이므로, 텐트 (2)에 의해 $I_{n,k}$에서 $T^n(x)$는 $k$가 짝수이면 $2^n x - k$, 홀수이면 $k + 1 - 2^n x$이다. 이것은 기울기가 $2^n$이나 $-2^n$인 일차식이므로 거리의 등식과 순증가·순감소를 얻고, 따라서 단사이다. $y \in [0, 1]$이면 짝수일 때 $x = \frac{k + y}{2^n}$, 홀수일 때 $x = \frac{k + 1 - y}{2^n}$이 $I_{n,k}$의 원소이고 $T^n(x) = y$이므로 전사이다.

$n \ge 1$이라 하자. $k$가 짝수이면 $T^n(x) = x$는 $(2^n - 1)x = k$와 같다. $2^n - 1 > 0$이므로 해는 $x = \frac{k}{2^n - 1}$ 하나이다. $k$는 짝수이고 $2^n - 1$은 홀수이므로 $k \le 2^n - 2$이고, 따라서 $0 \le x \le 1$이다. $2^n x = k + x$이므로 $x \in I_{n,k}$이다. $k$가 홀수이면 $(2^n + 1)x = k + 1$과 같고 해는 $x = \frac{k + 1}{2^n + 1}$ 하나이다. $0 \le x \le 1$이고 $2^n x = k + 1 - x$이므로 $x \in I_{n,k}$이다.

**2의 증명.** $x \in O$라 하자. $O$가 $[0, 1]$에서 열린집합이므로 $\varepsilon > 0$이 있어 $|x - y| < \varepsilon$인 모든 $y \in [0, 1]$이 $O$의 원소이다. [[archimedean-property|아르키메데스 성질]]의 (3)에 의해 $\frac1n < \varepsilon$인 자연수 $n$이 있고, $2^n \ge n$이므로 $\frac{1}{2^n} < \varepsilon$이다. $0 \le k \le 2^n - 1$이고 $k \le 2^n x$인 정수 $k$ 가운데 [[maximum-of-finite-set|가장 큰 것]]을 $k$라 하자($0$이 그런 정수이다). $k < 2^n - 1$이면 $2^n x < k + 1$이고, $k = 2^n - 1$이면 $2^n x \le 2^n = k + 1$이므로 $x \in I_{n,k}$이다. $y \in I_{n,k}$이면 $|x - y| \le \frac{1}{2^n} < \varepsilon$이므로 $I_{n,k} \subseteq O$이다. (1)에 의해 $T^n(O) = [0, 1]$이다. (1)의 $n = 1$, $k = 0$인 경우에 의해 $T$는 전사이므로, $m \ge n$이면 $T^m(O) = T^{m-n}([0, 1]) = [0, 1]$이다.

$U$, $V$가 공집합이 아닌 열린집합이면 $T^n(U) = [0, 1]$인 $n \ge 0$이 있어 $T^n(U) \cap V = V \ne \emptyset$이므로 $T$는 추이적이다. 또 위의 $O$, $n \ge 1$, $k$에 대하여 (1)에 의해 $T^n(p) = p$인 $p \in I_{n,k} \subseteq O$가 있다. 곧 공집합이 아닌 모든 열린집합에 주기점이 있으므로, [[closure-by-neighborhoods|근방으로 본 폐포]]의 (4)에 의해 주기점은 조밀하다. $[0, 1]$은 $\frac1i$($i \in \mathbb{N}$)을 모두 원소로 갖는 무한집합이다. 따라서 $T$는 혼돈이다.

$0 < \delta < \frac12$이고 $x \in [0, 1]$, $\varepsilon > 0$이라 하자. $O = \{y \in [0, 1] : |x - y| < \varepsilon\}$에 대하여 $T^n(O) = [0, 1]$인 $n$을 잡는다. $T^n(x) \le \frac12$이면 $T^n(y) = 1$인 $y \in O$를, $T^n(x) > \frac12$이면 $T^n(y) = 0$인 $y \in O$를 잡으면 $|T^n(x) - T^n(y)| \ge \frac12 > \delta$이다.

**3의 증명.** [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (3)에 의해 $\cos(2\theta) = 1 - 2(\sin\theta)^2$이므로 모든 $x \in [0, 1]$에서
$$
h(x) = \frac{1 - \cos(\pi x)}{2}
$$
이다. $x$가 $[0, 1]$을 움직이면 $\pi x$는 $[0, \pi]$를 움직인다. 아크코사인 (1)의 (i)과 (iv)에 의해 $\cos$는 $[0, \pi]$에서 순감소이고 $[0, \pi]$에서 $[-1, 1]$로의 전단사이므로, $h$는 순증가이고 $[0, 1]$에서 $[0, 1]$로의 전단사이다. [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)에 의해 $\cos$는 연속이므로 $h$도 [[composition-of-continuous-functions|연속]]이고, [[inverse-of-strictly-monotone-function|순단조함수의 역함수]]의 (3)에 의해 $h^{-1}$도 연속이다. [[continuity-agrees-with-analysis|두 뜻의 연속은 같으므로]] $h$는 위상동형사상이다.

$x \in [0, 1]$이라 하고 $\theta = \frac{\pi x}{2}$로 두면, [[cosine-and-sine|코사인과 사인]]의 (4)와 덧셈정리의 (3)에 의해
$$
\begin{aligned}
G(h(x)) &= 4(\sin\theta)^2\bigl(1 - (\sin\theta)^2\bigr) \\
&= (2\sin\theta\cos\theta)^2 \\
&= \bigl(\sin(\pi x)\bigr)^2
\end{aligned}
$$
이다. $x \le \frac12$이면 $h(T(x)) = \bigl(\sin(\pi x)\bigr)^2$이다. $x \ge \frac12$이면 $h(T(x)) = \bigl(\sin(\pi - \pi x)\bigr)^2$이고 아크코사인 (1)의 (iii)에 의해 이것도 $\bigl(\sin(\pi x)\bigr)^2$이다. 따라서 $h \circ T = G \circ h$이다. (2)와 [[devaney-chaos|데바니의 혼돈과 초깃값에 대한 민감성]]의 (2)에 의해 $G$는 혼돈이다.

**4의 증명.** 켤레 (1)에 의해 $h \circ T^n = G^n \circ h$이고 $h$는 전단사이므로, $T^n(x) = x$인 것은 정확히 $G^n(h(x)) = h(x)$일 때이다. 따라서 $G^n(y) = y$인 $y$ 전체는 $T^n(x) = x$인 $x$ 전체의 $h$에 의한 상이고, 텐트 (3)에 의해 정확히 $2^n$개이다. 텐트 (3)이 적은 수를 $h$에 넣으면 $h\left(\frac{2k}{2^n - 1}\right) = \left(\sin\frac{k\pi}{2^n - 1}\right)^2$, $h\left(\frac{2k}{2^n + 1}\right) = \left(\sin\frac{k\pi}{2^n + 1}\right)^2$이다. 텐트 (4)에 의해 $T$는 모든 자연수 $n$에 대하여 주기 $n$인 점을 가지므로 켤레 (3)의 (i)에 의해 $G$도 그렇다.

$n = 3$이면 $T^3(x) = x$의 해는 $0, \frac27, \frac47, \frac67$과 $\frac29, \frac49, \frac69, \frac89$이다. 이 가운데 $0$과 $\frac69 = \frac23$은 고정점이다. $T$는 $\frac27, \frac47, \frac67$을 이 차례로 돌리고($\frac67$은 $\frac27$로 간다), $\frac29, \frac49, \frac89$도 이 차례로 돌린다($\frac89$는 $\frac29$로 간다). [[periodic-point-of-a-map|주기점과 가장 작은 주기]]의 (1)에 의해 주기 $3$인 점은 모두 $T^3(x) = x$의 해이므로, $T$의 주기 $3$인 주기 궤도는 이 둘뿐이다. $h$로 옮기면 켤레 (1)과 (3)의 (i)에 의해 진술의 두 집합을 얻는다.
:::

## 예시와 반례

:::example[고정점과 주기 2인 점]
(4)에서 $n = 2$이면 $G^2(x) = x$인 점은 $0$, $\left(\sin\frac{\pi}{3}\right)^2 = \frac34$, $\left(\sin\frac{\pi}{5}\right)^2$, $\left(\sin\frac{2\pi}{5}\right)^2$의 넷입니다. $0$과 $\frac34$은 고정점이고([[trigonometric-values-and-pi-estimates|삼각함수의 값]]에서 $\sin\frac{\pi}{3} = \frac{\sqrt3}{2}$입니다), 나머지 둘은 서로를 바꾸는 주기 $2$인 점입니다. 텐트 사상에서는 $\frac25$와 $\frac45$입니다. $T\left(\frac25\right) = \frac45$이고 $T\left(\frac45\right) = \frac25$입니다. 한편 $G^2(x) = x$를 방정식으로 풀면 주기 $2$인 점은 $\frac{5 \pm \sqrt5}{8}$입니다. $h$가 순증가이므로 작은 것끼리 같고, $\left(\sin\frac{\pi}{5}\right)^2 = \frac{5 - \sqrt5}{8}$라는 값을 덤으로 얻습니다.
:::

:::example[분모가 2의 거듭제곱인 출발점]
$x = \frac{k}{2^n}$이고 $0 \le k \le 2^n$이면 $x$는 어떤 조각 $I_{n,j}$의 끝점이므로, (1)에 의해 $T^n(x)$는 $0$이거나 $1$이고 $T^{n+1}(x) = 0$입니다. 이런 점은 $[0, 1]$에 빽빽하지만 모두 고정점 $0$에 떨어져 멈춥니다. 바로 옆에는 끝없이 도는 주기점도 있고, [[transitivity-implies-dense-orbit|가분 완비 거리공간의 조밀한 궤도]]의 (1)에 의해 궤도가 $[0, 1]$에서 조밀한 점도 있습니다. 컴퓨터는 보통 분모가 $2$의 거듭제곱인 수로 계산하므로, $T$를 그대로 되풀이해 계산하면 얼마 뒤에 $0$만 나옵니다. 이것은 모든 점의 모습이 아니라 계산에 쓰는 수의 모습입니다.
:::

:::counterexample[기울기가 1인 텐트 사상]
$\operatorname{tent}_1 : [0, 1] \to [0, 1]$은 $x \le \frac12$이면 $x$, $x \ge \frac12$이면 $1 - x$입니다. 접기만 하고 늘이지 않습니다. 한 걸음 뒤에는 모든 점이 $[0, \frac12]$에 와서 멈춥니다. 열린집합 $\{x \in [0, 1] : x < \frac14\}$의 점은 하나도 움직이지 않으므로 $\{x \in [0, 1] : x > \frac34\}$에 닿지 못합니다. 따라서 추이적이 아니고 혼돈도 아닙니다. (2)에서는 조각의 길이가 줄어드는 만큼 기울기가 커지는 것이 쓰입니다.
:::

:::counterexample[실수 전체에서 본 같은 식]
$\operatorname{lgs}_4$를 $\mathbb{R}$ 위의 함수 $4x(1 - x)$로 보면 혼돈이 아닙니다. $x < 0$이면 $4x(1 - x) < 0$이므로 음수에서 출발한 점은 언제까지나 음수입니다. 그래서 $U = \{x : x < 0\}$에서 $V = \{x : x > 0\}$으로 갈 수 없습니다. (3)은 $[0, 1]$ 위의 함수에 대한 말입니다.
:::

## 확인 질문

:::check[짧은 열린구간이 온 구간을 덮는 때]
$O$가 $\frac13$과 $\frac13 + \frac{1}{100}$ 사이의 열린구간일 때, $T^n(O) = [0, 1]$인 가장 작은 $n$은 얼마일까요?

---

$8$입니다. $\frac{256}{3} = 85.3\ldots$이고 $256\left(\frac13 + \frac{1}{100}\right) = 87.8\ldots$이므로 $I_{8,86} \subseteq O$이고, (1)에 의해 $T^8(O) = [0, 1]$입니다. $n = 7$이면 $128$을 곱한 두 끝은 $42.6\ldots$과 $43.9\ldots$입니다. $O$는 $I_{7,42}$의 오른쪽 일부와 $I_{7,43}$의 왼쪽 일부로 이루어지고, 두 조각에서 $T^7$의 값이 $0$이 되는 점은 $\frac{42}{128}$와 $\frac{44}{128}$뿐인데 둘 다 $O$에 들지 않습니다. 그래서 $0 \notin T^7(O)$입니다. $T$는 전사이므로 $7$보다 작은 $n$에서 이미 온 구간을 덮었다면 $n = 7$에서도 덮어야 합니다. 따라서 $8$이 가장 작습니다.
:::

:::check[켤레가 옮기지 않는 것]
$x, y$가 같은 조각 $I_{1,k}$에 있으면 $|T(x) - T(y)| = 2|x - y|$입니다. $h$로 옮긴 두 점 $u = h(x)$, $v = h(y)$에 대해서도 $|G(u) - G(v)| = 2|u - v|$일까요?

---

아닙니다. $G(u) - G(v) = 4(u - v)(1 - u - v)$이므로 $u$와 $v$가 $\frac12$에 가까우면 거리는 크게 줄고, $0$에 가까우면 네 배 가까이 늘어납니다. 예컨대 $u = \frac14$, $v = \frac12$이면 $G(u) = \frac34$, $G(v) = 1$이라 거리가 $\frac14$ 그대로입니다. 위상 켤레는 연속과 열린집합으로 하는 말을 옮기고, 거리의 비율은 옮기지 않습니다.
:::
