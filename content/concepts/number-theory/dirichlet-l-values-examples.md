---
title: L(1, χ) 의 예
title_en: Examples of L(1, χ)
aliases: ["작은 법의 L(1, χ)", "법 3, 4, 5, 8 의 L(1, χ)", "Examples of L(1, chi) for moduli 3, 4, 5 and 8"]
kind: proposition
field: number-theory
msc: ["11M06"]
level: undergrad
summary: 법 3, 5, 8 의 주 지표가 아닌 지표마다 부분합 T_χ(y) 하나를 분수로 계산해, 그것이 꼬리의 한계 φ(q)/(⌊y⌋ + 1) 보다 크다는 것으로 L(1, χ) ≠ 0 을 보이고 L(1, χ) 가 드는 구간을 적는다. 법 4 는 L(1, χ) = π/4 에서 따른다. 그래서 법 3, 4, 5, 8 의 주 지표가 아닌 모든 지표에서 L(1, χ) ≠ 0 이다.
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, floor-function, euler-phi-function, definition-of-pi, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, complex-finite-sum, dirichlet-character, products-and-conjugates-of-dirichlet-characters, real-dirichlet-characters, dirichlet-characters-examples, dirichlet-l-value-at-one, companion-series-of-dirichlet-characters, l-value-of-character-mod-4]
proof: full
sources:
  - ref: metamath-set-mm
    loc: "set.mm:415302, dchrisumn0 (주석 415295–415301); set.mm:398022, leibpi"
    checked: original
    note: "출처의 dchrisumn0(set.mm:415302)은 주 지표가 아닌 모든 디리클레 지표 X 에서 F(a) = X(L(a))/a 의 부분합 수열의 극한 T 가 0 이 아니라는 것이고, 주석(415295–415301)은 이것을 'The sum sum_ n e. NN , X ( n ) / n is nonzero for all non-principal Dirichlet characters' 라고 적는다. 주석이 이것을 Shapiro 의 책 Lemma 9.4.4(p.382)라고 적는 것은 set.mm 의 주석이 적는 것이고 확인하지 않았다. 이 항목의 (6)은 그 결론을 법 3, 4, 5, 8 에서만, 부분합 하나의 계산으로 얻은 것이다. (2)의 값 π/4 는 leibpi(set.mm:398022)가 진술하는 라이프니츠 급수 Σ_{n≥0} (−1)ⁿ/(2n + 1) 의 합과 같은 대상이다."
  - ref: avigad-morris-dirichlet-character
    loc: "3.4절 Contemporary proofs of Dirichlet's theorem, main.tex:363 (p.19); 6.6소절 Kronecker, main.tex:834–838 (p.42)"
    checked: original
    note: "출처(main.tex:363, p.19)는 주 지표가 아닌 모든 지표에서 L(s, χ) 가 s → 1 일 때 'a finite nonzero limit' 을 갖는다는 것을 보이는 것이 증명의 핵심이라고 적는다. 이 항목의 (6)은 그 결론의 작은 법의 경우이다. 출처(main.tex:834–838, p.42)는 크로네커가 라이프니츠의 급수 π/4 = 1 − 1/3 + 1/5 − 1/7 + ⋯ 를 칭찬했다고 적는다. (2)와 (5)의 (ii)의 L(1, χ) = π/4 가 같은 급수이다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 법 3·4·5·8 의 부분합과 구간을 분수로 다시 계산"
updated: 2026-12-17
---

:::statement
$\mathfrak{X}_q$와 주 지표 $\chi_0$는 [[dirichlet-character|법 q 의 디리클레 지표]], 법 $3, 4, 5, 8$의 지표와 그 값은 [[dirichlet-characters-examples|디리클레 지표의 예]]의 (1)–(4), 켤레 지표 $\overline{\chi}$는 [[products-and-conjugates-of-dirichlet-characters|디리클레 지표의 곱과 켤레]], $\varphi$는 [[euler-phi-function|오일러 피 함수]], 부분합 $T_\chi$와 $L(1, \chi)$는 [[dirichlet-l-value-at-one|L(1, χ)]]의 것이다. 실수를 복소수 자리에 쓰는 약속은 [[complex-field|복소수체]]의 것이고, 실수인 복소수 사이의 부등식과 구간은 그 실수부로 읽는다.

다음이 성립한다. (1)–(5)의 지표는 모두 주 지표가 아니다.

1. (법 $3$) 주 지표가 아닌 지표 $\chi \in \mathfrak{X}_3$에서 $T_\chi(4) = 3/4$이다. $L(1, \chi)$는 $7/20$ 이상 $23/20$ 이하인 실수이고, 특히 $L(1, \chi) \ne 0$이다.
2. (법 $4$) 주 지표가 아닌 지표 $\chi \in \mathfrak{X}_4$에서 $L(1, \chi) = \pi/4$이고, $L(1, \chi) \ne 0$이다.
3. (법 $5$의 실수값 지표) $2$에서의 값이 $-1$인 $\chi \in \mathfrak{X}_5$에서 $T_\chi(6) = 7/12$이다. $L(1, \chi)$는 $1/84$ 이상 $97/84$ 이하인 실수이고, 특히 $L(1, \chi) \ne 0$이다.
4. (법 $5$의 실수값이 아닌 지표) $2$에서의 값이 $i$인 $\chi \in \mathfrak{X}_5$에서 $T_\chi(3) = 1 + \frac{1}{6}i$이고 $|T_\chi(3)| > 1$이며, $|L(1, \chi) - T_\chi(3)| \le 1$이다. $2$에서의 값이 $-i$인 지표는 $\overline{\chi}$이고 $T_{\overline{\chi}}(3) = 1 - \frac16 i$이며 $L(1, \overline{\chi}) = \overline{L(1, \chi)}$이다. 두 지표 모두에서 $L(1, \cdot) \ne 0$이다.
5. (법 $8$) $\varepsilon, \varepsilon' \in \{1, -1\}$이고 $3$, $5$에서의 값이 각각 $\varepsilon$, $\varepsilon'$인 $\chi \in \mathfrak{X}_8$을 $\chi_{\varepsilon, \varepsilon'}$로 쓰면 다음이 성립한다.
   - (i) $T_{\chi_{1, -1}}(3) = 4/3$이고, $L(1, \chi_{1, -1})$은 $1/3$ 이상 $7/3$ 이하인 실수이다.
   - (ii) $\chi_{-1, 1}$은 (2)의 법 $4$의 지표와 같은 함수 $\mathbb{Z} \to \mathbb{C}$이고, $L(1, \chi_{-1, 1}) = \pi/4$이다.
   - (iii) $T_{\chi_{-1, -1}}(7) = 64/105$이고, $L(1, \chi_{-1, -1})$은 $23/210$ 이상 $233/210$ 이하인 실수이다.

   특히 이 세 지표에서 $L(1, \chi) \ne 0$이다.
6. (정리) $q$가 $3, 4, 5, 8$ 가운데 하나이면, 주 지표가 아닌 모든 $\chi \in \mathfrak{X}_q$에서 $L(1, \chi) \ne 0$이다.
:::

:::english
$\mathfrak{X}_q$, the principal character, the characters modulo $3, 4, 5, 8$ and their values, conjugate characters, $\varphi$, $T_\chi$ and $L(1, \chi)$ are those of the corresponding entries. Inequalities and intervals between real complex numbers are read through their real parts.

The following hold; the characters in (1)–(5) are non-principal.

1. (Modulus $3$) $T_\chi(4) = 3/4$, and $L(1, \chi)$ is a real number between $7/20$ and $23/20$; in particular $L(1, \chi) \ne 0$.
2. (Modulus $4$) $L(1, \chi) = \pi/4 \ne 0$.
3. (The real character modulo $5$) For $\chi \in \mathfrak{X}_5$ with $\chi(2) = -1$, $T_\chi(6) = 7/12$, and $L(1, \chi)$ is a real number between $1/84$ and $97/84$; in particular $L(1, \chi) \ne 0$.
4. (The non-real characters modulo $5$) For $\chi \in \mathfrak{X}_5$ with $\chi(2) = i$, $T_\chi(3) = 1 + \frac16 i$, $|T_\chi(3)| > 1$ and $|L(1, \chi) - T_\chi(3)| \le 1$. The character with value $-i$ at $2$ is $\overline{\chi}$, $T_{\overline{\chi}}(3) = 1 - \frac16 i$ and $L(1, \overline{\chi}) = \overline{L(1, \chi)}$. Both values are nonzero.
5. (Modulus $8$) Write $\chi_{\varepsilon, \varepsilon'}$ for the $\chi \in \mathfrak{X}_8$ with values $\varepsilon$, $\varepsilon'$ at $3$, $5$. (i) $T_{\chi_{1, -1}}(3) = 4/3$ and $L(1, \chi_{1, -1}) \in [1/3, 7/3]$. (ii) $\chi_{-1, 1}$ is the same function $\mathbb{Z} \to \mathbb{C}$ as the character modulo $4$ in (2), and $L(1, \chi_{-1, 1}) = \pi/4$. (iii) $T_{\chi_{-1, -1}}(7) = 64/105$ and $L(1, \chi_{-1, -1}) \in [23/210, 233/210]$. In particular these three values are nonzero.
6. (Theorem) If $q$ is one of $3, 4, 5, 8$, then $L(1, \chi) \ne 0$ for every non-principal $\chi \in \mathfrak{X}_q$.
:::

## 직관

[[dirichlet-l-value-at-one|L(1, χ)]]의 (3)에 의해 $L(1, \chi)$는 부분합 $T_\chi(y)$에서 $\varphi(q)/(\lfloor y \rfloor + 1)$ 이내에 있습니다. 그래서 어떤 $y$에서 $|T_\chi(y)|$가 이 한계보다 크면, $L(1, \chi)$는 $0$에서 떨어진 구간 안에 있게 됩니다. 법이 작으면 몇 항만 더해 이런 $y$를 찾을 수 있고, 분수 계산 몇 줄로 $L(1, \chi) \ne 0$이 끝납니다.

이 방법은 지표 하나마다 계산이 필요하므로 모든 법을 한꺼번에 다룰 수는 없습니다. 법 $5$의 실수값 지표에서 여유가 $7/12 - 4/7 = 1/84$뿐인 것처럼, 한계와 부분합이 가까운 경우도 있습니다. 모든 지표에서 $L(1, \chi) \ne 0$이라는 것은 5단원과 6단원에서 이와 다른 방법으로 보입니다.

## 증명

:::idea
지표의 값을 예 항목에서 읽어 부분합을 분수로 계산하고, $\varphi(q)/(\lfloor y \rfloor + 1)$과 비교합니다. 구간은 [[dirichlet-l-value-at-one|L(1, χ)]]의 (3)에서, $0$이 아니라는 것은 그 항목의 (5)에서 나옵니다.
:::

:::proof
아래에서 $y$는 자연수이고 [[floor-function|바닥 함수]]의 (3)에 의해 $\lfloor y \rfloor = y$이므로 $T_\chi(y) = \sum_{n=1}^{y} \chi(n)/n$이다. 실수값 지표 $\chi$에서는 $\chi(n)/n$이 실수인 복소수이므로 [[complex-finite-sum|복소수의 유한 합]]의 (6)에 의해 $T_\chi(y)$는 실수의 유한 합으로 계산해도 같다. 또 실수값 지표에서 [[dirichlet-l-value-at-one|L(1, χ)]]의 (4)에 의해 $L(1, \chi)$는 실수이고, 실수 $x$에서 $|\iota(x)| = |x|$([[modulus-of-complex-number|복소수의 절댓값]]의 (5))이므로 그 항목의 (3)의 부등식 $|L(1, \chi) - T_\chi(y)| \le \varphi(q)/(y + 1)$은 실수의 부등식으로 읽힌다. 따라서 [[absolute-value|절댓값]]의 (8)에 의해
$$
\begin{aligned}
T_\chi(y) - \frac{\varphi(q)}{y + 1} &\le L(1, \chi) \\
&\le T_\chi(y) + \frac{\varphi(q)}{y + 1}
\end{aligned}
$$
이다(★).

**1의 증명.** [[euler-phi-function|오일러 피 함수]]의 (4)에 의해 $\varphi(3) = 2$이다. 지표의 값 $1, -1, 0$(법 $3$으로 $1, 2, 0$)에서
$$
T_\chi(4) = 1 - \frac12 + 0 + \frac14 = \frac34
$$
이고 $\varphi(3)/5 = 2/5$이다. (★)에 의해 $3/4 - 2/5 = 7/20 \le L(1, \chi) \le 3/4 + 2/5 = 23/20$이다. $7/20 > 0$이므로 $L(1, \chi) \ne 0$이다.

**2의 증명.** [[l-value-of-character-mod-4|법 4 의 L(1, χ)]]의 (2)에 의해 $L(1, \chi) = \pi/4$이고, [[definition-of-pi|원주율]]의 (4)에 의해 $\pi > 2 > 0$이므로 $\pi/4 \ne 0$이다.

**3의 증명.** $5$는 소수이므로 오일러 피 함수의 (4)에 의해 $\varphi(5) = 4$이다. 디리클레 지표의 예의 (3)에서 $\omega = -1$로 두면 $\chi$의 값은 법 $5$로 $1, 2, 3, 4, 0$인 정수에서 $1, -1, -1, 1, 0$이다. 따라서
$$
\begin{aligned}
T_\chi(6) &= 1 - \frac12 - \frac13 + \frac14 + 0 + \frac16 \\
&= \frac{12 - 6 - 4 + 3 + 2}{12} = \frac{7}{12}
\end{aligned}
$$
이고 $\varphi(5)/7 = 4/7$이다. (★)에 의해 $7/12 - 4/7 = 1/84 \le L(1, \chi) \le 7/12 + 4/7 = 97/84$이고, $1/84 > 0$이므로 $L(1, \chi) \ne 0$이다.

**4의 증명.** $\omega = i$로 두면 $\omega^3 = -i$, $\omega^2 = -1$이므로 $\chi$의 값은 법 $5$로 $1, 2, 3$인 정수에서 $1, i, -i$이다. 복소수의 유한 합의 (2)와 체 $\mathbb{C}$의 연산으로
$$
\begin{aligned}
T_\chi(3) &= 1 + \frac{i}{2} - \frac{i}{3} \\
&= 1 + \Bigl(\frac12 - \frac13\Bigr) i = 1 + \frac16 i
\end{aligned}
$$
이다. 복소수의 절댓값의 (1)에 의해 $|T_\chi(3)|^2 = 1 + 1/36 > 1$이다. $0 \le |T_\chi(3)|$이고 $|T_\chi(3)| \le 1$이면 $|T_\chi(3)|^2 \le 1$일 것이므로 $|T_\chi(3)| > 1$이다. $\varphi(5)/(3 + 1) = 1$이므로 L(1, χ)의 (3)에 의해 $|L(1, \chi) - T_\chi(3)| \le 1$이고, 그 항목의 (5)에 의해 $L(1, \chi) \ne 0$이다.

디리클레 지표의 예의 (3)에 의해 $2$에서의 값이 $-i$인 지표는 $\chi$의 켤레이다. L(1, χ)의 (4)에 의해 $T_{\overline{\chi}}(3) = \overline{T_\chi(3)} = 1 - \frac16 i$이고 $L(1, \overline{\chi}) = \overline{L(1, \chi)}$이다. [[complex-conjugate|켤레복소수]]의 (2)에 의해 $0$이 아닌 복소수의 켤레는 $0$이 아니므로 $L(1, \overline{\chi}) \ne 0$이다.

**5의 증명.** $1, \dots, 8$ 가운데 $8$과 서로소인 것은 $1, 3, 5, 7$이므로 $\varphi(8) = 4$이다. 디리클레 지표의 예의 (4)에 의해 $\chi_{\varepsilon, \varepsilon'}$의 값은 법 $8$로 $1, 3, 5, 7$인 정수에서 $1, \varepsilon, \varepsilon', \varepsilon\varepsilon'$이고 짝수에서 $0$이다.

(i) $\chi_{1, -1}$의 값은 $1, 2, 3$에서 $1, 0, 1$이므로 $T(3) = 1 + 0 + 1/3 = 4/3$이고, $\varphi(8)/4 = 1$이다. (★)에 의해 $1/3 \le L(1, \chi_{1, -1}) \le 7/3$이다.

(ii) 디리클레 지표의 예의 (4)의 마지막 문장에 의해 $\chi_{-1, 1}$은 법 $4$의 지표 $\chi$와 같은 함수 $\mathbb{Z} \to \mathbb{C}$이다. $L(1, \cdot)$는 함숫값 $\chi(n)/n$의 급수의 합이므로 두 값은 같고, (2)에 의해 $\pi/4$이다.

(iii) $\chi_{-1, -1}$의 값은 $1, \dots, 7$에서 $1, 0, -1, 0, -1, 0, 1$이므로
$$
\begin{aligned}
T(7) &= 1 - \frac13 - \frac15 + \frac17 \\
&= \frac{105 - 35 - 21 + 15}{105} = \frac{64}{105}
\end{aligned}
$$
이고 $\varphi(8)/8 = 1/2$이다. (★)에 의해 $64/105 - 1/2 = 23/210 \le L(1, \chi_{-1, -1}) \le 64/105 + 1/2 = 233/210$이다.

(i)과 (iii)의 아래 끝은 양수이고 (ii)는 (2)에 의해 $0$이 아니다.

**6의 증명.** 디리클레 지표의 예의 (1)–(4)에 의해 법 $3$, $4$의 주 지표가 아닌 지표는 각각 하나, 법 $5$의 것은 $2$에서의 값이 $-1, i, -i$인 셋, 법 $8$의 것은 $(\varepsilon, \varepsilon')$이 $(1, 1)$이 아닌 셋이다. (1)–(5)가 이들을 모두 다룬다. $\blacksquare$
:::

## 예시와 반례

:::example[짝 급수의 합 J_χ 의 부호]
같은 지표들에서 [[companion-series-of-dirichlet-characters|디리클레 지표의 짝 급수]]의 합 $J_\chi$를 프로그램으로 계산한 값은 다음과 같습니다. 이 값들은 증명한 것이 아니라 계산한 것입니다.

| 법 | 지표 | $J_\chi$ |
|---|---|---|
| 3 | 주 지표가 아닌 것 | −0.2227 |
| 4 | 주 지표가 아닌 것 | −0.1929 |
| 5 | $\chi(2) = -1$ | −0.3562 |
| 5 | $\chi(2) = i$ | −0.1546 + 0.0442i |
| 8 | $\chi_{1, -1}$ | 0.0230 |
| 8 | $\chi_{-1, -1}$ | −0.3940 |

실수값 지표의 $J_\chi$는 지표에 따라 음수이기도 하고 양수이기도 합니다. $\chi_{1, -1}$에서는 양수이지만 크기가 $0.023$ 정도라, 짝 급수의 꼬리 어림 $\varphi(8)\ln M/M$으로 이 부호를 확인하려면 그 한계가 $0.023$보다 작아지는 $M \ge 1239$의 꼬리를 써야 합니다. 같은 방법으로 계산한 $L(1, \chi)$는 차례로 약 $0.6046$, $0.7854$, $0.4304$, $0.8648 + 0.2042i$, $1.1107$, $0.6232$이고, 모두 위 진술의 구간 안에, 법 $5$의 실수값이 아닌 지표에서는 $T_\chi(3)$에서 $1$ 이내에 있습니다.
:::

:::counterexample[법 5 의 실수값 지표에서는 y = 1, …, 5 로 판정이 되지 않는다]
$2$에서의 값이 $-1$인 $\chi \in \mathfrak{X}_5$에서 자연수 $y = 1, 2, 3, 4, 5$의 $T_\chi(y)$는 $1, \frac12, \frac16, \frac{5}{12}, \frac{5}{12}$이고, 한계 $4/(y + 1)$은 $2, \frac43, 1, \frac45, \frac23$입니다. 다섯 경우 모두 $|T_\chi(y)|$가 한계 이하이므로 [[dirichlet-l-value-at-one|L(1, χ)]]의 (5)를 쓸 수 없습니다. 판정이 처음 되는 자연수는 $y = 6$이고, 그때도 여유는 $1/84$뿐입니다. (5)는 $L(1, \chi) \ne 0$이기 위한 충분조건일 뿐이므로, 판정이 되지 않는 $y$가 있다고 해서 $L(1, \chi) = 0$인 것은 아닙니다.
:::

## 확인 질문

:::check[(5)의 (ii)에서 법 8 의 지표를 따로 계산하지 않아도 되는 까닭은 무엇입니까?]
$\chi_{-1, 1}$은 홀수에서 $1, -1, 1, -1$(법 $8$로 $1, 3, 5, 7$)이고 짝수에서 $0$이라, 법 $4$의 지표와 모든 정수에서 값이 같습니다. $L(1, \chi)$와 $T_\chi$는 함숫값만으로 정해지므로 값도 같습니다. 다만 꼬리의 한계는 $\varphi(8) = 4$와 $\varphi(4) = 2$로 달라, 같은 부분합을 법 $8$의 지표로 보면 한계가 두 배가 됩니다.
:::

:::check[법 4 에서는 어떤 $y$로 (5)의 판정이 됩니까?]
[[dirichlet-l-value-at-one|L(1, χ)]]의 확인 질문 '법 $4$의 주 지표가 아닌 지표 $\chi$와 $y = 2$에 (5)를 써 보십시오.'에서처럼 $y = 2$이면 $T_\chi(2) = 1 > 2/3$입니다. 이 항목의 (2)는 판정 대신 [[l-value-of-character-mod-4|법 4 의 L(1, χ)]]의 값 $\pi/4$를 씁니다.
:::
