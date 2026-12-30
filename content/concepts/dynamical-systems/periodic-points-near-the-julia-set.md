---
title: 줄리아 집합 가까이의 주기점
title_en: Periodic Points Near the Julia Set
aliases: [줄리아 집합은 주기점 전체의 폐포에 든다, 주기점의 집적, periodic points accumulate on the Julia set]
kind: theorem
field: dynamical-systems
msc: ["37F10", "37C25"]
level: undergrad
summary: "z²+c 의 줄리아 집합의 점을 중심으로 하는 모든 원판에 z²+c 의 주기점이 무한히 많음을 증명한다. 따라서 줄리아 집합은 주기점 전체의 집합의 폐포에 포함된다. 역상의 조밀성을 증명할 때 쓴 보조정리에서 만나지 않는 함수를 항등함수로 잡는다."
requires: [filled-julia-set, julia-set, complex-number, complex-plane-as-metric-space, interior-and-closure, finite-set, periodic-point-of-a-map, preimages-are-dense-in-the-julia-set, complex-triangle-inequality]
proof: full
sources:
  - ref: fornaess-complex-dynamics
    loc: "1장, Theorem 1.24 와 그 증명 (p.9)"
    checked: original
    note: "출처는 다항함수의 줄리아 집합이 밀어내는 주기점 전체의 폐포라는 더 강한 정리를 증명한다. 밀어내지 않는 주기 궤도가 유한 개뿐이라는 것과, 값을 빠뜨리는 정칙함수의 족에 대한 몽텔의 정리를 쓴다. 이 항목은 그 둘을 쓰지 않으며, 주기점이 밀어낸다는 것과 줄리아 집합의 점이라는 것을 말하지 않는다. 가까이에 주기점이 없다고 하고 모순을 찾는 출발점은 출처와 같다."
  - ref: milnor-one-complex-variable
    loc: "§11, 11.1 Theorem 과 두 증명 (PDF pp.60–61, 절 안의 쪽 11-1, 11-2)"
    checked: original
    note: "출처는 차수가 2 이상인 유리함수의 줄리아 집합이 밀어내는 주기점 전체의 폐포와 같다는 정리를 줄리아의 증명과 파투의 증명 두 가지로 보인다. 파투의 증명은 몽텔의 정리로 가까이에 주기점이 있음을 보이고, 밀어내지 않는 주기 궤도가 유한 개라는 것으로 마친다. (1)은 그 앞부분에 해당하는 결론을 z²+c 에서 다른 방법으로 얻은 것이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
함수 $f_c(z) = z^2 + c$와 채워진 줄리아 집합 $\mathrm{K}_c$는 [[filled-julia-set|z²+c 의 채워진 줄리아 집합]], 줄리아 집합 $\mathrm{J}_c$는 [[julia-set|줄리아 집합]]의 것이다. 복소수는 [[complex-number]], $\mathbb{C}$의 거리와 위상, 열린 공 $B(a, r)$는 [[complex-plane-as-metric-space|복소평면의 거리]], 폐포는 [[interior-and-closure|내부와 폐포]], 무한집합은 [[finite-set|유한집합]]의 것이다. 주기점은 [[periodic-point-of-a-map|주기점과 가장 작은 주기]]의 것이다. $c$는 복소수이고 $\operatorname{Per}(f_c)$는 $f_c$의 주기점 전체의 집합이라 하자.

1. (**주기점이 있다**) $\zeta \in \mathrm{J}_c$이고 $r$이 양의 실수이면 $B(\zeta, r)$는 $f_c$의 주기점을 갖는다.
2. (무한히 많다) (1)에서 $B(\zeta, r) \cap \operatorname{Per}(f_c)$는 무한집합이다.
3. (폐포) $\mathrm{J}_c \subseteq \overline{\operatorname{Per}(f_c)} \subseteq \mathrm{K}_c$이다.
:::

:::english
The function $f_c(z) = z^2 + c$ and the filled Julia set $\mathrm{K}_c$ are those of the entry on the filled Julia set of $z^2 + c$, and the Julia set $\mathrm{J}_c$ is that of the entry on the Julia set. Complex numbers, the metric and topology of $\mathbb{C}$ and open balls $B(a, r)$, closures, and infinite sets are those of the entries on complex numbers, the metric of the complex plane, interior and closure, and finite sets. Periodic points are those of the entry on periodic points and least periods. Let $c$ be a complex number and let $\operatorname{Per}(f_c)$ be the set of all periodic points of $f_c$.

1. (**There is a periodic point**) If $\zeta \in \mathrm{J}_c$ and $r$ is a positive real number, then $B(\zeta, r)$ contains a periodic point of $f_c$.
2. (Infinitely many) In (1), $B(\zeta, r) \cap \operatorname{Per}(f_c)$ is an infinite set.
3. (Closure) $\mathrm{J}_c \subseteq \overline{\operatorname{Per}(f_c)} \subseteq \mathrm{K}_c$.
:::

## 직관

[[preimages-are-dense-in-the-julia-set|역상의 조밀성]]의 (1)은 줄리아 집합의 점 둘레의 원판 $D$에서 $f_c^n$이 정칙함수 $b$를 한 번도 만나지 않는다면, $f_c$의 고정점인 $b(w)$가 있다고 말합니다. $b$를 상수함수로 잡으면 역상에 관한 정리가 나오고, 항등함수 $b(z) = z$로 잡으면 주기점에 관한 정리가 나옵니다. $f_c^n(z) = z$인 점이 $D$에 없다고 했는데 고정점 $w$가 $D$에 있다는 결론이 나오므로, 이번에는 모순이 바로 보입니다.

이 정리는 $\mathrm{J}_c$의 점 가까이에 주기점이 있다고 말할 뿐, 그 주기점이 $\mathrm{J}_c$의 점이라고 말하지 않습니다. 주기점은 모두 $\mathrm{K}_c$의 점이지만 끌어당기는 궤도의 점은 $\mathrm{K}_c$의 내부에 있습니다. 출처에는 $\mathrm{J}_c$가 밀어내는 주기점 전체의 폐포라는 더 강한 정리가 있으나, 그 증명은 이 강의에서 다루지 않는 도구를 씁니다.

## 증명

:::idea
원판에 주기점이 없다고 하고, [[preimages-are-dense-in-the-julia-set|역상의 조밀성]]의 (1)을 $b(z) = z$에 쓴다. 그러면 원판 안에 고정점이 있게 되어 모순이다.
:::

:::hint
원판 $D$에 주기점이 없다는 말을 모든 자연수 $n$에 대한 부등식 $f_c^n(z) \ne z$로 바꾸어 적어 보세요.
:::

:::proof
$D = B(\zeta, r)$라 하자.

**1의 증명.** $D$에 주기점이 없다고 하자. 그러면 모든 자연수 $n$과 $D$의 모든 $z$에서 $f_c^n(z) \ne z$이다. $b(z) = z$로 정한 $b : D \to \mathbb{C}$는 정칙함수이고 $D$에서 $|b(z)| \le |\zeta| + r$이므로 유계이다. [[preimages-are-dense-in-the-julia-set|역상의 조밀성]]의 (1)에 의해 $f_c(b(w)) = b(w)$, 곧 $f_c(w) = w$인 $w \in D$가 있다. 이것은 $n = 1$일 때 $f_c^n(z) \ne z$라는 것에 어긋난다.

**2의 증명.** $E = D \cap \operatorname{Per}(f_c)$가 유한집합이라 하자. $\mathrm{J}_c$에는 고립점이 없으므로([[preimages-are-dense-in-the-julia-set|역상의 조밀성]]의 (3)) $D \cap \mathrm{J}_c$는 유한집합이 아니다. 유한집합이라면 $\zeta$와 $D \cap \mathrm{J}_c$의 나머지 점 사이의 거리의 최솟값보다 작은 반지름으로 $\zeta$를 $\mathrm{J}_c$의 다른 점과 떼어 놓을 수 있기 때문이다. 따라서 $\eta \in (D \cap \mathrm{J}_c) - E$가 있다. $D$가 열린집합이고 $E$가 유한집합이므로 $B(\eta, \delta) \subseteq D$이고 $B(\eta, \delta) \cap E = \emptyset$인 $\delta > 0$이 있다. 그러면 $B(\eta, \delta)$에는 주기점이 없고, 이것은 (1)을 $\eta$와 $\delta$에 쓴 것에 어긋난다.

**3의 증명.** (1)에 의해 $\mathrm{J}_c$의 점의 모든 근방은 $\operatorname{Per}(f_c)$와 만나므로 $\mathrm{J}_c \subseteq \overline{\operatorname{Per}(f_c)}$이다. [[filled-julia-set|z²+c 의 채워진 줄리아 집합]]의 (3)의 (ii)에 의해 $\operatorname{Per}(f_c) \subseteq \mathrm{K}_c$이고 $\mathrm{K}_c$는 닫힌집합이므로 $\overline{\operatorname{Per}(f_c)} \subseteq \mathrm{K}_c$이다.
:::

## 예시와 반례

:::example[$c = 0$일 때의 주기점]
$f_0^n(z) = z^{2^n} = z$인 점은 $0$과 1의 $(2^n - 1)$제곱근입니다. $n = 2$이면 1의 세제곱근이고, $n = 3$이면 1의 일곱제곱근입니다. $n$이 커질수록 단위원 위에 촘촘히 놓이므로 단위원의 모든 점 가까이에 주기점이 있습니다. $0$은 주기점이지만 $\mathrm{J}_0$의 점이 아닙니다. 이 경우 $\overline{\operatorname{Per}(f_0)}$은 단위원과 $\{0\}$의 합집합이고, $\mathrm{J}_0$과도 $\mathrm{K}_0$과도 다릅니다.
:::

:::example[$c = -2$일 때 작은 주기의 점]
$f_{-2}$의 고정점은 $2$와 $-1$입니다. $f_{-2}^2(z) - z = z^4 - 4z^2 - z + 2 = (z^2 - z - 2)(z^2 + z - 1)$이므로 주기 $2$인 점은 $\frac{-1 \pm \sqrt5}{2}$입니다. $2\cos\theta$ 꼴로 쓰면 $f_{-2}(2\cos\theta) = 2\cos 2\theta$이고, $k$가 정수일 때 $\theta = \frac{2\pi k}{2^n - 1}$이면 $2^n\theta = \theta + 2\pi k$이므로 $2\cos\theta$는 $f_{-2}^n$의 고정점입니다. 이런 점은 $n$이 커질수록 선분 $\mathrm{J}_{-2}$에 촘촘히 놓입니다.
:::

:::counterexample[$\mathrm{K}_c$의 점 가까이에는 주기점이 없을 수 있다]
(1)에서 $\zeta \in \mathrm{J}_c$를 $\zeta \in \mathrm{K}_c$로 바꿀 수 없습니다. $c = 0$이고 $\zeta = \frac12$이면 $B(\frac12, \frac14)$의 점 $z$에서 $0 < |z| < 1$이므로 $|f_0^n(z)| = |z|^{2^n} < |z|$입니다. 이 원판에는 주기점이 없습니다.
:::

## 확인 질문

:::check[고정점 하나만 있는 경우]
$c = \frac14$이면 $f_c$의 고정점은 $\frac12$ 하나뿐입니다. (2)에 의해 $\frac12$ 가까이에 무한히 많은 주기점이 있습니까?

---

그렇습니다. [[julia-set|줄리아 집합]]의 반례에서 본 대로 $\frac12 \in \mathrm{J}_{1/4}$입니다. $\frac12$ 둘레의 어떤 원판에도 주기점이 무한히 많고, 그 가운데 $\frac12$이 아닌 것은 고정점이 아니므로 가장 작은 주기가 $2$ 이상입니다.
:::

:::check[주기점은 모두 $\mathrm{J}_c$ 가까이에 있는가?]
거꾸로 모든 주기점이 $\mathrm{J}_c$의 점이거나 $\mathrm{J}_c$의 점으로 모여들까요?

---

그렇지 않습니다. $c = 0$일 때 $0$은 주기점이지만 단위원 $\mathrm{J}_0$과의 거리가 $1$입니다. (3)의 두 포함 관계는 어느 쪽도 등호로 바꿀 수 없는 경우가 있습니다.
:::
