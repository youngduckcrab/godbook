---
title: L(1, χ) = 0 인 지표는 많아야 하나
title_en: At Most One Character with Vanishing L(1, χ)
aliases: [Z_q, "L(1, χ) 가 0 인 지표의 집합", 개수 논법, at most one exceptional character, "the set of characters with L(1, chi) = 0"]
kind: theorem
field: number-theory
msc: ["11N13", "11M20"]
level: undergrad
summary: 법 q 의 주 지표가 아닌 디리클레 지표 χ 가운데 L(1, χ) = 0 인 것 전체의 집합을 Z_q 로 쓴다. Z_q 는 켤레를 취해도 Z_q 에 머물고, 원소가 많아야 하나이다. 법 q 로 1 인 n 의 Λ(n)/n 의 합은 0 이상인데, 그것을 지표로 쓰면 주 지표가 ln x 를 더하고 Z_q 의 지표가 하나마다 ln x 를 빼며 나머지는 유계이기 때문이다.
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, natural-logarithm, laws-of-logarithm, sum-over-a-finite-set, euler-phi-function, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, dirichlet-character, products-and-conjugates-of-dirichlet-characters, dirichlet-l-value-at-one, dirichlet-l-values-examples, von-mangoldt-sum-for-principal-character, von-mangoldt-sum-when-l-value-is-nonzero, von-mangoldt-sum-when-l-value-is-zero, von-mangoldt-sum-over-a-residue-class]
proof: full
sources:
  - ref: metamath-set-mm
    loc: "set.mm:414284, dchrvmaeq0; set.mm:414620, rpvmasum2; set.mm:414734, dchrisum0re"
    checked: original
    note: "set.mm 은 주 지표가 아니고 X(n)/n 의 급수의 합이 0 인 지표의 집합을 W 로 두고(dchrvmaeq0 의 가정 414279–414280, 주석 414281–414283), rpvmasum2(414620)는 φ(N) 과 법 N 으로 A 인 n ≤ x 의 Λ(n)/n 의 합의 곱이 (log x)(1 − |W|) 와 O(1) 만큼만 다르다는 것이다. 그 주석(414613–414619)은 'where M is the number of non-principal Dirichlet characters with sum_ n e. NN , X ( n ) / n = 0 . Our goal is to show this set is empty' 라 적고 이것을 Shapiro 의 책의 Equation 9.4.3 이라 하며, 가정 rpvmasum2.z1(414612)은 W 의 원소가 있으면 A = 1 이라는 것이다. dchrisum0re(414734)는 W 의 원소가 실수값 지표라는 것이고 주석(414730–414733)은 이것을 Lemma 9.4.4 의 일부라 적으며, 그 증명의 라벨 목록에 rpvmasum2 와 dchrinv 가 있다. Shapiro 의 번호는 set.mm 주석이 적는 것이고 이 사이트는 책에서 확인하지 못했다. set.mm 은 개수를 O(1) 꼴의 근사식에 넣고, 이 항목은 a = 1 에서 상수를 밝힌 부등식으로 개수가 2 이상이면 ln x 가 위로 유계라는 모순을 낸다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 법 7 의 지표 부분합 T 와 |T|^2 를 다시 계산하고 Dirichlet 1837 의 5절과 6절을 번역본 원문으로 확인"
updated: 2026-12-17
---

:::statement
$q$는 자연수이다. $\mathfrak{X}_q$, 주 지표 $\chi_0$와 그 성질의 번호는 [[dirichlet-character|법 q 의 디리클레 지표]], 켤레 지표 $\overline{\chi}$는 [[products-and-conjugates-of-dirichlet-characters|디리클레 지표의 곱과 켤레]], $L(1, \chi)$는 [[dirichlet-l-value-at-one|L(1, χ)]]의 것이다. 원소의 개수 $|Z|$와 유한집합 위의 실수의 합은 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다.

**집합 $Z_q$.** $\mathfrak{X}_q$의 원소 $\chi$ 가운데 $\chi \ne \chi_0$이고 $L(1, \chi) = 0$인 것 전체의 집합을
$$
Z_q = \{\chi \in \mathfrak{X}_q : \chi \ne \chi_0,\ L(1, \chi) = 0\}
$$
로 쓴다. 조건의 $L(1, \chi)$는 $\chi \ne \chi_0$일 때 정해진다. $Z_q$는 유한집합 $\mathfrak{X}_q$의 부분집합이므로 유한집합이다. 이 강의에서 $Z_q$는 이 집합을 가리킨다.

다음이 성립한다.

1. (켤레) $\chi \in Z_q$이면 $\overline{\chi} \in Z_q$이다.
2. (많아야 하나) $|Z_q| \le 1$이다. 곧 $Z_q$는 공집합이거나 원소가 하나인 집합이다.
:::

:::english
Let $q$ be a natural number, and let $Z_q$ be the set of $\chi \in \mathfrak{X}_q$ with $\chi \ne \chi_0$ and $L(1, \chi) = 0$; it is a finite set.

1. If $\chi \in Z_q$, then $\overline{\chi} \in Z_q$.
2. $|Z_q| \le 1$.
:::

## 직관

[[von-mangoldt-sum-over-a-residue-class|한 잉여류 위의 폰 망골트 합]]을 $a = 1$에서 쓰면, 법 $q$로 $1$인 $n$의 $\Lambda(n)/n$의 합의 $\varphi(q)$배는 모든 지표의 $\operatorname{Re} S_\chi(x)$의 합입니다. 왼쪽은 $0$ 이상입니다. 오른쪽에서 주 지표의 항은 $\ln x$와 상수만큼만 다르고, $Z_q$의 지표의 항은 하나마다 $-\ln x$와 $\varphi(q)$보다 덜 차이 나며, 나머지 지표의 항은 $x$와 상관없는 상수로 눌립니다. 그래서 $Z_q$에 원소가 $m$개 있으면 오른쪽은 $(1 - m)\ln x$와 상수만큼만 다릅니다. $m \ge 2$이면 이것은 $x$가 커질 때 음수가 되어 왼쪽이 $0$ 이상이라는 것과 어긋납니다.

$m = 1$인 경우는 이 논법으로 배제되지 않습니다. 그때 오른쪽은 상수로 눌린 채 머물 수 있기 때문입니다.

(1)은 $L(1, \overline{\chi})$가 $L(1, \chi)$의 켤레라는 것에서 바로 나옵니다. 그래서 $Z_q$의 원소는 켤레끼리 짝지어 들어 있고, 원소가 하나뿐이라면 그 지표는 자기 자신의 켤레, 곧 실수값 지표여야 합니다.

## 증명

:::idea
$m = |Z_q|$로 두고, 한 잉여류 위의 폰 망골트 합의 (2)를 $a = 1$에서 쓴 뒤 지표를 주 지표, $Z_q$, 나머지로 나눕니다. 세 부분을 차례로 [[von-mangoldt-sum-for-principal-character|주 지표의 폰 망골트 합]]의 (3)의 (i), [[von-mangoldt-sum-when-l-value-is-zero|L(1, χ) = 0 일 때의 폰 망골트 합]]의 (3), [[von-mangoldt-sum-when-l-value-is-nonzero|L(1, χ) ≠ 0 일 때의 폰 망골트 합]]의 (4)로 위에서 누르면, 모든 $x \ge 1$에서 $(m - 1)\ln x$가 $x$와 상관없는 상수 이하입니다.
:::

:::hint
$m \ge 2$이고 $x \ge 1$이면 $\ln x \le (m - 1)\ln x$입니다. 자연로그는 위로 유계가 아닙니다.
:::

:::proof
디리클레 지표는 [[dirichlet-character|법 q 의 디리클레 지표]]의 번호를 "지표의"로, 유한집합 위의 실수의 합은 [[sum-over-a-finite-set|유한집합 위의 합]]의 번호를 "집합 합의"로 인용한다.

**(1).** $\chi \in Z_q$라 하자. [[products-and-conjugates-of-dirichlet-characters|디리클레 지표의 곱과 켤레]]의 (1)에 의해 $\overline{\chi} \in \mathfrak{X}_q$이다. $\chi \ne \chi_0$이므로 [[dirichlet-l-value-at-one|L(1, χ)]]의 (4)에 의해 $\overline{\chi} \ne \chi_0$이고 $L(1, \overline{\chi}) = \overline{L(1, \chi)} = \overline{0}$이며, [[complex-conjugate|켤레복소수]]의 (4)에 의해 $\overline{0} = 0$이다. 그래서 $\overline{\chi} \in Z_q$이다.

**(2).** $m = |Z_q|$로 두고, $W = (\mathfrak{X}_q - \{\chi_0\}) - Z_q$라 하자. $W$의 원소 $\chi$는 $\chi \ne \chi_0$이고 $L(1, \chi) \ne 0$이며, $W$는 유한집합 $\mathfrak{X}_q$의 부분집합이다. $\chi \in W$마다 실수
$$
B_\chi = \frac{2\varphi(q)\bigl(1 + \varphi(q)\bigr)}{|L(1, \chi)|} + 4\varphi(q)
$$
를 두고(분모는 [[modulus-of-complex-number|복소수의 절댓값]]의 (1)에 의해 양수이다) $C = \sum_{\chi \in W} B_\chi$로 둔다. $C$는 $x$와 상관없는 실수이다.

$x \ge 1$인 실수 $x$를 잡자. $\gcd(1, q) = 1$이므로 [[von-mangoldt-sum-over-a-residue-class|한 잉여류 위의 폰 망골트 합]]의 (4), (2), (3)에 의해
$$
\begin{aligned}
0 &\le \varphi(q) \sum_{\substack{1 \le n \le x \\ n \equiv 1 \pmod q}} \frac{\Lambda(n)}{n} \\
&= \operatorname{Re} S_{\chi_0}(x) + \sum_{\chi \in \mathfrak{X}_q - \{\chi_0\}} \operatorname{Re} S_\chi(x)
\end{aligned}
$$
이다(첫 부등식은 그 (4)의 왼쪽 부등식에 $0 < \varphi(q)$를 곱한 것이다). $Z_q \subseteq \mathfrak{X}_q - \{\chi_0\}$이므로 집합 합의 (5)의 (ii)에 의해 마지막 합은 $Z_q$ 위의 합과 $W$ 위의 합의 합이다. 세 부분을 차례로 누른다.

- [[von-mangoldt-sum-for-principal-character|주 지표의 폰 망골트 합]]의 (3)의 (i)에 의해 $\operatorname{Re} S_{\chi_0}(x) \le \ln x + 2 + \ln 4$이다.
- $\chi \in Z_q$이면 [[von-mangoldt-sum-when-l-value-is-zero|L(1, χ) = 0 일 때의 폰 망골트 합]]의 (3)에 의해 $\operatorname{Re} S_\chi(x) < -\ln x + \varphi(q)$이다. 집합 합의 (4)의 (ii)와 (iv)에 의해 $\sum_{\chi \in Z_q} \operatorname{Re} S_\chi(x) \le m\bigl(\varphi(q) - \ln x\bigr)$이다.
- $\chi \in W$이면 복소수의 절댓값의 (6)과 [[absolute-value|절댓값]]의 (6)에 의해 $\operatorname{Re} S_\chi(x) \le |S_\chi(x)|$이고, [[von-mangoldt-sum-when-l-value-is-nonzero|L(1, χ) ≠ 0 일 때의 폰 망골트 합]]의 (4)에 의해 $|S_\chi(x)| \le B_\chi$이다. 집합 합의 (4)의 (ii)에 의해 $\sum_{\chi \in W} \operatorname{Re} S_\chi(x) \le C$이다.

세 부등식을 더하면
$$
\begin{aligned}
0 &\le \ln x + 2 + \ln 4 \\
&\quad + m\bigl(\varphi(q) - \ln x\bigr) + C
\end{aligned}
$$
이고, 정리하면 모든 $x \ge 1$에서
$$
\begin{aligned}
&(m - 1)\ln x \le D, \\
&D = 2 + \ln 4 + m\,\varphi(q) + C
\end{aligned}
$$
이다. $D$는 $x$와 상관없는 실수이다.

$m \ge 2$라고 하자. $x \ge 1$이면 [[natural-logarithm|자연로그]]의 (1)과 (3)에 의해 $0 \le \ln x$이고 $1 \le m - 1$이므로 $\ln x \le (m - 1)\ln x \le D$이다. 한편 [[laws-of-logarithm|로그의 성질]]의 (5)에 의해, $K < y$인 모든 양의 실수 $y$에서 $D < \ln y$인 양의 실수 $K$가 있다. $y = K + 1$로 두면 $1 < y$이고 $K < y$이므로 $D < \ln y$인데, $y \ge 1$이라 앞의 것에 의해 $\ln y \le D$이다. 이것은 모순이므로 $m \ge 2$가 아니다. $m$은 $0$ 이상인 정수이므로 $m \le 1$이다.
:::

## 예시와 반례

:::example[q 가 1 이나 2 이면]
[[dirichlet-character|법 q 의 디리클레 지표]]의 (4)에 의해 $q = 1$이나 $q = 2$이면 $\mathfrak{X}_q = \{\chi_0\}$이므로 $Z_q$는 공집합입니다. 증명의 식은 $0 \le \operatorname{Re} S_{\chi_0}(x) \le \ln x + 2 + \ln 4$만 남고, 모순이 생길 여지가 없습니다.
:::

:::example[법 3, 4, 5, 8 에서]
[[dirichlet-l-values-examples|L(1, χ) 의 예]]의 (6)에 의해 $q$가 $3, 4, 5, 8$ 가운데 하나이면 주 지표가 아닌 모든 지표에서 $L(1, \chi) \ne 0$이므로 $Z_q$는 공집합입니다. 이때 $m = 0$이고 증명의 부등식은 $-\ln x \le D$로, 늘 참입니다.
:::

:::example[법 4 에서 증명의 왼쪽]
법 $4$에서 $a = 1$인 왼쪽 $2 \sum_{n \le x,\ n \equiv 1} \Lambda(n)/n$을 프로그램으로 계산하면 $x = 10, 100, 1000, 10000$에서 약 $0.888$, $3.057$, $5.382$, $7.700$이고, $\ln x$를 빼면 $-1.415$, $-1.548$, $-1.526$, $-1.511$입니다. $Z_4$가 공집합이라 주 지표의 $\ln x$가 그대로 남고, 왼쪽은 $\ln x$와 상수만큼만 다르게 자랍니다.
:::

:::example[원소가 하나일 때는 모순이 없다]
$m = 1$이면 증명의 부등식은 $0 \le D$이고, $x$와 상관없이 성립할 수 있습니다. 주 지표의 $\ln x$와 $Z_q$의 지표 하나의 $-\ln x$가 서로 지워지기 때문입니다. 그래서 이 항목만으로는 $Z_q$가 공집합이라는 것까지 얻지 못합니다.
:::

## 역사와 맥락

Metamath 의 set.mm 은 디리클레 정리의 형식 증명에서 $L(1, \chi) = 0$인 주 지표가 아닌 지표의 집합을 따로 두고, 한 잉여류 위의 $\Lambda(n)/n$의 합이 그 집합의 원소의 개수가 들어간 꼴로 $\ln x$를 따라간다는 근사식을 세웁니다. 그 주석은 이 집합이 공집합임을 보이는 것을 목표로 적고, 집합의 원소가 실수값 지표라는 것을 따로 정리로 둡니다.

## 확인 질문

:::check[증명에서 $a = 1$을 쓰는 까닭은 무엇입니까?]
$\overline{\chi(1)} = 1$이라 모든 지표의 항이 $\operatorname{Re} S_\chi(x)$가 되기 때문입니다. 다른 $a$에서는 $Z_q$의 지표의 항이 $\operatorname{Re}\bigl(\overline{\chi(a)}\, S_\chi(x)\bigr)$이고, $\overline{\chi(a)}$가 $1$이 아니면 $-\ln x$ 가까이로 내려간다고 말할 수 없습니다.
:::

:::check[$Z_q$의 원소가 하나뿐이면 그 지표의 켤레는 무엇입니까?]
(1)에 의해 켤레도 $Z_q$의 원소이고 $Z_q$의 원소는 하나뿐이므로, 켤레는 그 지표 자신입니다.
:::
